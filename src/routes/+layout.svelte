<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import CookieBanner from '$lib/components/CookieBanner.svelte';
	import { m } from '$lib/paraglide/messages.js';
	import { base } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();
	
	// State pro otevření cookie banneru
	let openCookieBanner = $state(false);
	
	function triggerCookieBanner() {
		openCookieBanner = true;
	}

	// Move focus explicitly: the router skips the native focus move when the hash is unchanged
	function focusMain(event: MouseEvent) {
		event.preventDefault();
		document.getElementById('main-content')?.focus();
	}

	// The locale is set by load in +layout.ts (during prerender and in the browser).

	// Canonical URL pro SEO - vždy odkazuje na produkční doménu
	const canonicalUrl = $derived(`https://www.aiscr.cz${page.url.pathname}`);
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="{base}/ais-mini.png" />
	<link rel="canonical" href={canonicalUrl} />
</svelte:head>

<a href="#main-content" class="skip-link" onclick={focusMain}>{m['nav.skipToContent']()}</a>
<!-- Cookie banner comes first in the DOM so it is the first thing reachable by keyboard -->
<CookieBanner bind:shouldOpen={openCookieBanner} />
<div class="min-h-screen flex flex-col">
	<Header />
	<main id="main-content" tabindex="-1" class="flex-1 focus:outline-none" style="padding-top: 120px;">
		{@render children?.()}
	</main>
	<Footer onOpenCookies={triggerCookieBanner} />
</div>

<style>
	.skip-link {
		position: fixed;
		top: 8px;
		left: 8px;
		z-index: 100;
		padding: 12px 16px;
		background: #ffffff;
		color: #000000;
		border: 2px solid #000000;
		font-weight: 500;
		transform: translateY(-200%);
	}

	.skip-link:focus {
		transform: none;
	}
</style>
