import { cloudflare } from '@cloudflare/vite-plugin'
import mtow from '@kitschpatrol/unplugin-mtow/vite'
import { svelte, vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import metascope from 'unplugin-metascope/vite'
import { defineConfig } from 'vite'
import { base } from './cloudflare.config.ts'

export default defineConfig({
	base,
	plugins: [
		// In development, the Svelte plugin sets options that Workers reject on the default "ssr" environment
		cloudflare({ viteEnvironment: { name: 'worker' } }),
		// Svelte options live here instead of in a svelte.config.js
		svelte({ configFile: false, preprocess: vitePreprocess() }),
		metascope(),
		mtow({ tier: 'paid' }),
	],
	server: {
		open: process.env.CI === undefined,
	},
})
