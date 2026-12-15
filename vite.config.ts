import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	server: {
		allowedHosts: ['.trycloudflare.com']
	},
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Site estático para o GitHub Pages. A app é uma SPA (ver src/routes/+layout.ts):
			// cada rota vira uma casca HTML, e o 404.html atende os caminhos não gerados.
			adapter: adapter({ fallback: '404.html' }),

			// No Pages o site fica em /<repositório>; o workflow passa o caminho em BASE_PATH.
			paths: {
				base: (process.env.BASE_PATH ?? '') as '' | `/${string}`
			}
		})
	]
});
