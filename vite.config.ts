import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// Must run before sveltekit() so <enhanced:img> is transformed first.
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Fully static output for Cloudflare's CDN: every route is prerendered, no SSR at runtime.
			adapter: adapter({ precompress: false, strict: true }),
			// 404.html is served at any URL depth, so asset URLs must be absolute rather than relative.
			paths: { relative: false }
		})
	]
});
