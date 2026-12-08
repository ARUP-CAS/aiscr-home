import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit(),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			// Locale comes from the URL via load in +layout.ts and lives per tab.
			// The default cookie strategy is shared across tabs, so a CS tab could
			// render English text after an EN tab was opened.
			strategy: ['globalVariable', 'baseLocale']
		})
	]
});
