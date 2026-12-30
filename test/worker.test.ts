import { beforeEach, describe, expect, it, vi } from 'vitest'
import { base } from '../cloudflare.config'
import worker from '../cloudflare/worker'

const origin = 'https://frontiernerds.com'

// Vitest resets Vite's `base`, which the build takes from cloudflare.config.ts
beforeEach(() => {
	vi.stubEnv('BASE_URL', base)
	return () => {
		vi.unstubAllEnvs()
	}
})

describe('legacy redirects', () => {
	it.each([
		['/48x48', '/all-thumbs'],
		['/48x48/', '/all-thumbs'],
		['/48x48?x=1', '/all-thumbs?x=1'],
		['/48x48/version.json', '/all-thumbs/version.json'],
		['/48x48/foo/bar?x=1&y=2', '/all-thumbs/foo/bar?x=1&y=2'],
		// Must not turn into a redirect to another host
		['/48x48//example.com', '/all-thumbs//example.com'],
		['/48x48///example.com', '/all-thumbs///example.com'],
	])('permanently redirects %s to %s', (from, to) => {
		const response = worker.fetch(new Request(origin + from))
		expect(response.status).toBe(301)
		expect(response.headers.get('location')).toBe(origin + to)
	})
})

describe('unmatched paths', () => {
	it.each(['/48x48foo', '/all-thumbs/nope', '/all-thumbs-other', '/'])(
		'responds to %s with an empty 404',
		async (path) => {
			const response = worker.fetch(new Request(origin + path))
			expect(response.status).toBe(404)
			expect(await response.text()).toBe('')
		},
	)
})
