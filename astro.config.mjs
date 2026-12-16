// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeFigure from './src/lib/rehype-figure.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://bambootv.github.io',
	i18n: {
		defaultLocale: 'vi',
		locales: ['vi', 'en'],
		routing: {
			prefixDefaultLocale: true,
		},
	},
	markdown: {
		// Lone images in posts get a caption (applies to .mdx too)
		rehypePlugins: [rehypeFigure],
	},
	integrations: [
		mdx(),
		sitemap({
			// The root only redirects to /vi/ or /en/; short-video viewer pages are noindex (the grid pages stay)
			filter: (page) =>
				page !== 'https://bambootv.github.io/' && !/\/(vi\/video-ngan|en\/shorts)\/[^/]+\/$/.test(page),
			i18n: {
				defaultLocale: 'vi',
				locales: { vi: 'vi-VN', en: 'en-US' },
			},
		}),
	],
});
