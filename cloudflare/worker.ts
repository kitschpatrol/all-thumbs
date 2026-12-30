/** Legacy path, redirected to the site's base path. */
const legacyBase = '/48x48'

/**
 * Cloudflare Worker that redirects legacy URLs to the site's base path. Static
 * assets are served without running it, so it only receives requests that match
 * no asset. A `_redirects` file can't do this, because Cloudflare ignores its
 * rules for paths outside of the assets' `basePath`.
 */
export default {
	fetch(request: Request): Response {
		const url = new URL(request.url)

		if (url.pathname !== legacyBase && !url.pathname.startsWith(`${legacyBase}/`)) {
			return new Response(undefined, { status: 404 })
		}

		// Assigning only the path keeps the redirect on this origin, even for /48x48///example.com
		const rest = url.pathname.slice(legacyBase.length)
		url.pathname = import.meta.env.BASE_URL + (rest === '/' ? '' : rest)
		return Response.redirect(url.href, 301)
	},
}
