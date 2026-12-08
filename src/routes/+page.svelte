<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import Features from '$lib/components/Features.svelte';
	import Services from '$lib/components/Services.svelte';
	import MoreInfo from '$lib/components/MoreInfo.svelte';
	import BlogPreview from '$lib/components/BlogPreview.svelte';
	import FAQ from '$lib/components/FAQ.svelte';
	import Terms from '$lib/components/Terms.svelte';
	import About from '$lib/components/About.svelte';
	import { m } from '$lib/paraglide/messages.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{m['meta.title']()}</title>
	<meta name="description" content={m['meta.description']()} />
</svelte:head>

<Hero />
<Features />
<Services />
<MoreInfo />
<BlogPreview posts={data.news} />
<FAQ />
<Terms />
<About />
