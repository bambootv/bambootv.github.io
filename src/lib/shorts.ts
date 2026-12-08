import { getRelativeLocaleUrl } from 'astro:i18n';
import { type ShortSource, shorts } from '../data/shorts';
import { type Lang, pagePath } from '../i18n/ui';
import { type SeriesRef, getTopics } from './posts';

export interface Short {
	// YouTube video id, also the last segment of the page's URL
	id: string;
	title: string;
	channel: string;
	url: string;
	// The video on YouTube
	source: string;
	// The most specific place it belongs to: its series if it has one, otherwise its topic
	place: SeriesRef;
}

function parseId(url: string) {
	const id = url.match(/^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:shorts\/|watch\?(?:.*&)?v=)|youtu\.be\/)([\w-]{11})(?![\w-])/)?.[1];
	if (!id) throw new Error(`src/data/shorts.ts: "${url}" is not a YouTube video link.`);
	return id;
}

// Every short video, in the order of src/data/shorts.ts. Throws on bad links and unknown places.
export async function getShorts(lang: Lang): Promise<Short[]> {
	const topics = await getTopics(lang);
	const seen = new Set<string>();

	const findPlace = ({ url, topic, series }: ShortSource) => {
		const path = series ? `${topic}/${series}` : topic;
		const place = topics.flatMap((node) => [node, ...node.children]).find((node) => node.path === path);
		if (!place) throw new Error(`src/data/shorts.ts: "${url}" belongs to "${path}", which doesn't exist.`);
		return { title: place.entry.data.title, url: place.url };
	};

	return shorts.map((short) => {
		const id = parseId(short.url);
		if (seen.has(id)) throw new Error(`src/data/shorts.ts: video "${id}" is listed twice.`);
		seen.add(id);
		return {
			id,
			title: lang === 'en' ? short.titleEn : short.title,
			channel: short.channel,
			url: getRelativeLocaleUrl(lang, pagePath('shorts', lang, id)),
			source: `https://www.youtube.com/shorts/${id}`,
			place: findPlace(short),
		};
	});
}
