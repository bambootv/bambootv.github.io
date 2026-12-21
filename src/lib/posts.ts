import { type CollectionEntry, getCollection } from 'astro:content';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { type Lang, defaultLang, locales, pages, seriesSegment } from '../i18n/ui';

// Content ids mirror the folders in `src/content/topics/`, always three levels deep:
//   topic   <lang>/<topic>
//   series  <lang>/<topic>/<series>
//   post    <lang>/<topic>/<series>/<NN>-<slug>
// Topics and series are the same kind of node (a folder with an index.md), told apart by depth.
//
// Each language names its own folders and files, and they become that language's URL:
// '/vi/suc-khoe/chu-de/y-hoc-dong-tay/' and '/en/health/topics/eastern-and-western-medicine/' (the segment after
// the topic is `seriesSegment`). A translated folder says which default-language folder it
// translates with `vi:` in its index.md (no `vi:` means the same folder name); a translated post
// pairs with the default-language post that has the same NN in that series.
// A language that has no file of its own for a node shows the default language's file instead,
// under the default language's folder names.

export interface SeriesRef {
	title: string;
	url: string;
}

export interface Post {
	entry: CollectionEntry<'posts'>;
	// Language of the file in use; differs from the page's language when it is a fallback
	lang: Lang;
	// Languages that have their own file
	translations: Lang[];
	url: string;
	// The same post in every language, without the locale: 'suc-khoe/chu-de/y-hoc-dong-tay/khac-biet-va-bo-tro'
	paths: Record<Lang, string>;
	// 1-based position in its series
	part: number;
	series: SeriesRef;
}

export type Level = 'topic' | 'series';
const LEVELS: Level[] = ['topic', 'series'];

// A topic or a series.
export interface Series {
	entry: CollectionEntry<'series'>;
	level: Level;
	lang: Lang;
	translations: Lang[];
	// Its default-language folders, the same in every language, e.g. 'cong-viec/dap-xe-xuyen-viet'.
	// src/data/shorts.ts and the home page refer to nodes by this path.
	path: string;
	url: string;
	// The same node in every language, without the locale: 'work/topics/cycling-across-vietnam'
	paths: Record<Lang, string>;
	// The levels above it, outermost first; empty for a topic
	ancestors: SeriesRef[];
	// Series of a topic, by their `order`; empty for a series
	children: Series[];
	// Posts of a series, in reading order; empty for a topic
	posts: Post[];
	// Posts at or below this level
	postCount: number;
}

// '01-chuan-bi' -> { order: 1, slug: 'chuan-bi' }
function parseFileName(file: string) {
	const [, order, slug] = file.match(/^(\d+)-?(.*)$/)!;
	return { order: Number(order), slug: slug || file };
}

const langOf = (entry: { id: string }) => entry.id.split('/')[0] as Lang;
// 'vi/a/b' -> 'a/b'
const pathOf = (entry: { id: string }) => entry.id.split('/').slice(1).join('/');
// 'a/b' -> 'a', 'a' -> ''
const parentOf = (path: string) => path.split('/').slice(0, -1).join('/');
const lastOf = (path: string) => path.split('/').at(-1)!;
const depthOf = (path: string) => path.split('/').length;

// Top-level URL segments that already mean something, so a topic can't use them
const RESERVED = [...Object.values(pages).flatMap((slugs) => Object.values(slugs)), 'img', 'css', 'js', 'fonts', ...locales];

// Own language first, then the default language, then whatever exists.
function pick<T extends { id: string }>(candidates: T[], lang: Lang) {
	const inLang = (wanted: Lang) => candidates.find((entry) => langOf(entry) === wanted);
	return inLang(lang) ?? inLang(defaultLang) ?? candidates[0];
}

function groupBy<T>(items: T[], key: (item: T) => string) {
	const groups = new Map<string, T[]>();
	for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
	return groups;
}

const perLang = (value: (lang: Lang) => string) =>
	Object.fromEntries(locales.map((lang) => [lang, value(lang)])) as Record<Lang, string>;

// The topics as seen from one language, each with its series and their posts.
export async function getTopics(lang: Lang): Promise<Series[]> {
	const [seriesEntries, postEntries] = await Promise.all([getCollection('series'), getCollection('posts')]);

	const misplaced = postEntries.find((post) => depthOf(parentOf(pathOf(post))) !== LEVELS.length);
	if (misplaced) {
		throw new Error(`"${misplaced.id}" must sit in a series folder: <topic>/<series>/NN-post.md`);
	}
	const tooDeep = seriesEntries.find((entry) => depthOf(pathOf(entry)) > LEVELS.length);
	if (tooDeep) {
		throw new Error(`"${tooDeep.id}" is a folder inside a series. A series holds only posts.`);
	}
	const reserved = seriesEntries.find((entry) => depthOf(pathOf(entry)) === 1 && RESERVED.includes(pathOf(entry)));
	if (reserved) {
		throw new Error(`A topic can't be named "${pathOf(reserved)}": that URL is already taken. Rename the folder.`);
	}

	// Every folder's default-language path, which ties its translations together:
	// 'en/health/eastern-and-western-medicine' -> 'suc-khoe/y-hoc-dong-tay'.
	const byId = new Map(seriesEntries.map((entry) => [entry.id, entry]));
	const keys = new Map<string, string>();
	const keyOfFolder = (id: string): string => {
		const known = keys.get(id);
		if (known !== undefined) return known;
		const entry = byId.get(id);
		const [folderLang, ...folders] = id.split('/');
		if (!entry) throw new Error(`"${id}" holds posts or series but has no index.md. Add one.`);
		const own = folderLang === defaultLang ? lastOf(id) : (entry.data.vi ?? lastOf(id));
		const key = folders.length === 1 ? own : `${keyOfFolder(parentOf(id))}/${own}`;
		keys.set(id, key);
		return key;
	};
	const seriesGroups = groupBy(seriesEntries, (entry) => keyOfFolder(entry.id));
	const missing = seriesEntries.find(
		(entry) => langOf(entry) !== defaultLang && entry.data.vi && !langsOf(seriesGroups.get(keyOfFolder(entry.id))!).includes(defaultLang),
	);
	if (missing) {
		throw new Error(`"${missing.id}" translates "${keyOfFolder(missing.id)}", which has no ${defaultLang} folder. Fix its \`vi:\`.`);
	}

	// Posts pair up by their NN within a series: '<series key>/<NN>'.
	const postKeyOf = (post: CollectionEntry<'posts'>) =>
		`${keyOfFolder(parentOf(post.id))}/${parseFileName(lastOf(post.id)).order}`;
	const postGroups = groupBy(postEntries, postKeyOf);
	for (const [key, group] of postGroups) {
		const twice = locales.find((l) => group.filter((post) => langOf(post) === l).length > 1);
		if (twice) {
			throw new Error(`Two posts in "${twice}/${parentOf(key)}" share the number ${lastOf(key)}. Renumber one.`);
		}
	}

	// Name of a node in one language: its own file's, else the fallback's.
	const folderName = (candidates: CollectionEntry<'series'>[], l: Lang) => lastOf(pick(candidates, l).id);
	const postName = (candidates: CollectionEntry<'posts'>[], l: Lang) => parseFileName(lastOf(pick(candidates, l).id)).slug;

	const build = (key: string, ancestors: SeriesRef[], parentPaths?: Record<Lang, string>): Series => {
		const candidates = seriesGroups.get(key)!;
		const entry = pick(candidates, lang);
		const paths = perLang((l) =>
			parentPaths ? `${parentPaths[l]}/${folderName(candidates, l)}` : `${folderName(candidates, l)}/${seriesSegment[l]}`,
		);
		const url = getRelativeLocaleUrl(lang, paths[lang]);
		const ref = { title: entry.data.title, url };

		const posts = [...postGroups]
			.filter(([postKey]) => parentOf(postKey) === key)
			.sort(([a], [b]) => Number(lastOf(a)) - Number(lastOf(b)))
			.map(([, translations], index) => {
				const post = pick(translations, lang);
				const postPaths = perLang((l) => `${paths[l]}/${postName(translations, l)}`);
				return {
					entry: post,
					lang: langOf(post),
					translations: translations.map(langOf),
					url: getRelativeLocaleUrl(lang, postPaths[lang]),
					paths: postPaths,
					part: index + 1,
					series: ref,
				};
			});

		const children = sorted(
			[...seriesGroups.keys()]
				.filter((child) => parentOf(child) === key)
				.map((child) => build(child, [...ancestors, ref], paths)),
		);

		return {
			entry,
			level: LEVELS[depthOf(key) - 1],
			lang: langOf(entry),
			translations: langsOf(candidates),
			path: key,
			url,
			paths,
			ancestors,
			children,
			posts,
			postCount: posts.length + children.reduce((sum, child) => sum + child.postCount, 0),
		};
	};

	const topics = sorted([...seriesGroups.keys()].filter((key) => depthOf(key) === 1).map((key) => build(key, [])));

	// A translated folder and an untranslated one could end up with the same name in a language.
	const everything = topics.flatMap((topic) => [topic, ...topic.children]).flatMap((node) => [node, ...node.posts]);
	for (const l of locales) {
		const seen = new Set<string>();
		for (const { paths } of everything) {
			if (seen.has(paths[l])) throw new Error(`Two pages would share the URL /${l}/${paths[l]}/. Rename a folder or file.`);
			seen.add(paths[l]);
		}
	}
	return topics;
}

const langsOf = (entries: { id: string }[]) => entries.map(langOf);

// Sorts siblings by their `order`.
const sorted = (nodes: Series[]) => nodes.sort((a, b) => a.entry.data.order - b.entry.data.order);

// Every series of every topic, as listed on the Chủ đề / Topics page.
export async function getAllSeries(lang: Lang): Promise<Series[]> {
	return (await getTopics(lang)).flatMap((topic) => topic.children);
}

// Every post under a node in reading order: series by series.
const getReadingOrder = (series: Series): Post[] => [
	...series.posts,
	...series.children.flatMap(getReadingOrder),
];

const newestFirst = (posts: Post[]) =>
	posts.sort((a, b) => b.entry.data.pubDate.valueOf() - a.entry.data.pubDate.valueOf());

// Every post under a node, newest first.
export const getNewestPosts = (series: Series): Post[] => newestFirst(getReadingOrder(series));

// Every post of a language, newest first.
export async function getPosts(lang: Lang): Promise<Post[]> {
	return newestFirst((await getTopics(lang)).flatMap(getReadingOrder));
}

// "2 months ago" / "2 tháng trước". Computed at build time, so it only refreshes on deploy.
export function getRelativeTime(date: Date, lang: Lang) {
	const days = Math.max(0, Math.floor((Date.now() - date.valueOf()) / 86_400_000));
	const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
	if (days < 30) return rtf.format(-days, 'day');
	if (days < 365) return rtf.format(-Math.floor(days / 30), 'month');
	return rtf.format(-Math.floor(days / 365), 'year');
}

// `/<topic>/<seriesSegment>/[<path>/]` is a topic, a series or a post. Topics use the series page too.
export type SeriesRouteProps =
	| { kind: 'series'; series: Series }
	// `prev` and `next` stay within the post's series, and stop at its ends
	| { kind: 'post'; post: Post; series: Series; prev?: Post; next?: Post };

export async function getSeriesRouteStaticPaths(lang: Lang) {
	return (await getTopics(lang)).flatMap((topic) => {
		// 'health/topics/a/b' -> { topic: 'health', path: 'a/b' }; the topic page itself has no path
		const params = ({ paths }: { paths: Record<Lang, string> }) => {
			const [topicName, , ...rest] = paths[lang].split('/');
			return { topic: topicName, path: rest.join('/') || undefined };
		};
		return [
			{
				params: params(topic),
				props: { kind: 'series', series: topic } satisfies SeriesRouteProps,
			},
			...topic.children.flatMap((series) => [
				{
					params: params(series),
					props: { kind: 'series', series } satisfies SeriesRouteProps,
				},
				...series.posts.map((post, index) => ({
					params: params(post),
					props: {
						kind: 'post',
						post,
						series,
						prev: series.posts[index - 1],
						next: series.posts[index + 1],
					} satisfies SeriesRouteProps,
				})),
			]),
		];
	});
}
