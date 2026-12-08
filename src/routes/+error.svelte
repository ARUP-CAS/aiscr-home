<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { getLocale } from '$lib/paraglide/runtime';
	import { base } from '$app/paths';
	import { page } from '$app/state';

	const homeHref = `${base}${getLocale() === 'en' ? '/en/' : '/'}`;
	const heading = $derived(page.status === 404 ? m['error.notFound']() : m['error.title']());
</script>

<svelte:head>
	<title>{page.status} {heading} - AIS CR</title>
</svelte:head>

<div class="w-full px-4 sm:px-6 lg:px-8 py-16" style="max-width: 1312px; margin: 0 auto; font-family: 'Roboto', sans-serif;">
	<h1 class="text-4xl font-bold text-black mb-4" style="font-family: 'Roboto Slab', serif;">
		{page.status} – {heading}
	</h1>
	{#if page.status !== 404 && page.error?.message}
		<p class="text-black mb-6">{page.error.message}</p>
	{/if}
	<a href={homeHref} class="inline-block px-6 py-2 bg-white text-black border-2 border-black font-medium hover:bg-gray-100 transition-colors">
		{m['error.backHome']()}
	</a>
</div>
