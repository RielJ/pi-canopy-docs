import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;

	// A page without headings would show an "On this page" column holding only "Overview".
	// Drop it, so the column appears only where it helps someone jump around the page.
	const items = route.toc?.items ?? [];
	if (items.length <= 1 && (items[0]?.children.length ?? 0) === 0) route.toc = undefined;
});
