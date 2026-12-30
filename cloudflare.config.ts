import { defineConfig, triggers } from 'cf/config'

/** Path the site is served from. Also Vite's `base`. */
export const base = '/all-thumbs'

export default defineConfig({
	worker: {
		assets: {
			basePath: base,
			htmlHandling: 'drop-trailing-slash',
			notFoundHandling: 'none',
		},
		compatibilityDate: '2026-10-11',
		entrypoint: 'cloudflare/worker.ts',
		name: 'all-thumbs',
		observability: {
			enabled: true,
		},
		previewUrls: false,
		triggers: [
			triggers.fetch({
				pattern: `frontiernerds.com${base}*`,
			}),
			// Legacy path, redirected to the base by cloudflare/worker.ts
			triggers.fetch({
				pattern: 'frontiernerds.com/48x48*',
			}),
		],
		workersDev: false,
	},
})
