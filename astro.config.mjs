// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { defaultTitles } from './src/ec-default-titles.mjs';

const site = 'https://canopy.rielj.xyz';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [
		starlight({
			// Fails the build on a broken internal link or #anchor. /demo/ is the live demo, which
			// Vercel proxies from the pi-canopy-demo project (vercel.json), so Astro never builds it.
			plugins: [starlightLinksValidator({ exclude: ['/', '/demo/', '/demo/**'] })],
			// Drops a one-entry "On this page" column.
			routeMiddleware: './src/routeData.ts',
			title: 'pi-canopy',
			description:
				'pi-canopy is a web app for running many Pi coding agents on your own machine, and for keeping track of what they are doing.',
			// The branch icon from the app, next to the text title.
			logo: { src: './src/assets/pi-canopy-icon.svg', alt: '' },
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/RielJ/pi-canopy' }],
			editLink: { baseUrl: 'https://github.com/RielJ/pi-canopy-docs/edit/main/' },
			lastUpdated: true,
			components: {
				PageTitle: './src/components/PageTitle.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			// Code sits on a dark panel in both themes, as on tailwindcss.com. The frame around it
			// (label row, inset panel) is styled in custom.css. The blues are the app's card colours.
			expressiveCode: {
				themes: ['github-dark-default'],
				plugins: [defaultTitles()],
				useStarlightUiThemeColors: false,
				styleOverrides: {
					borderRadius: '0.75rem',
					borderColor: 'rgb(239 235 226 / 0.1)',
					codeBackground: '#141e28',
					codeFontFamily: "'JetBrains Mono Variable', ui-monospace, Menlo, Consolas, monospace",
					codeFontSize: '0.875rem',
					codePaddingBlock: '1rem',
					codePaddingInline: '1.25rem',
					uiFontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
					uiFontSize: '0.8125rem',
					frames: {
						frameBoxShadowCssValue: 'none',
						editorBackground: '#141e28',
						editorTabBarBackground: '#0e1720',
						editorActiveTabBackground: '#0e1720',
						editorActiveTabIndicatorTopColor: 'transparent',
						editorActiveTabIndicatorBottomColor: 'transparent',
						editorTabBarBorderBottomColor: 'rgb(239 235 226 / 0.1)',
						terminalBackground: '#141e28',
						terminalTitlebarBackground: '#0e1720',
						terminalTitlebarForeground: '#9fa9b4',
						terminalTitlebarDotsOpacity: '0',
						terminalTitlebarBorderBottomColor: 'rgb(239 235 226 / 0.1)',
					},
				},
			},
			customCss: ['./src/styles/fonts.css', './src/styles/tokens.css', './src/styles/custom.css'],
			head: [
				// Share cards on X, LinkedIn, Discord and Slack. Starlight sets og:title and
				// og:description per page; the image is the same for every page.
				{ tag: 'meta', attrs: { property: 'og:image', content: `${site}/og.png` } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og.png` } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
			],
			// Each group lists the pages in its folder, ordered by their sidebar.order.
			sidebar: [
				{ label: 'Get started', items: [{ autogenerate: { directory: 'start' } }] },
				{ label: 'Concepts', items: [{ autogenerate: { directory: 'concepts' } }] },
				{ label: 'Phone access', items: [{ autogenerate: { directory: 'phone' } }] },
				{ label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
				// Served by a Vercel rewrite, not by Astro, so it is a plain link.
				{ label: 'Try the demo', link: '/demo/' },
			],
		}),
	],
});
