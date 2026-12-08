<script lang="ts">
	// Header komponenta pro navigaci
	import { Menu, X, Facebook, Linkedin, Youtube, Github, Globe } from '@lucide/svelte';
	import { m } from '$lib/paraglide/messages.js';
	import { getLocale } from '$lib/paraglide/runtime';
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { page } from '$app/state';

	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);

	// The locale is known at render time (set by load in +layout.ts), so the prerendered
	// HTML already has the right label and links and nothing changes after hydration (#54).
	const currentLocale = getLocale();
	const targetLocale = currentLocale === 'en' ? 'cs' : 'en';

	// Get locale path for links (empty for CS, '/en' for EN)
	function getLocalePath(): string {
		return currentLocale === 'en' ? '/en' : '';
	}

	// Link to the same page in the other language. `base` is relative during prerender
	// (paths.relative) and absolute in the browser – strip it only in the latter case.
	const switchHref = $derived.by(() => {
		let pathname: string = page.url.pathname;
		if (base.startsWith('/') && pathname.startsWith(base)) pathname = pathname.slice(base.length);
		const target =
			currentLocale === 'en' ? pathname.replace(/^\/en(?=\/|$)/, '') || '/' : '/en' + pathname;
		return base + target;
	});

	// Keep the anchor (#faq etc.) when switching; it is unknown at prerender time
	function switchLocale(event: MouseEvent) {
		// Leave new-tab/window clicks (Ctrl/Cmd/Shift/Alt, middle button) to the browser
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const hash = window.location.hash;
		if (!hash || hash === '#main-content') return;
		event.preventDefault();
		window.location.href = switchHref + hash;
	}

	onMount(() => {
		const handleScroll = () => {
			isScrolled = window.scrollY > 50;
		};
		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && mobileMenuOpen) {
				mobileMenuOpen = false;
				document.getElementById('mobile-menu-button')?.focus();
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('keydown', handleKeydown);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<header class="header bg-black fixed top-0 left-0 right-0 z-50 {isScrolled ? 'header-scrolled' : ''}">
	<div class="mx-auto px-4 sm:px-6 lg:px-8 h-full" style="max-width: 1312px;">
		<div class="flex justify-between items-center h-full">
			<!-- Logo -->
			<a href="{base}{currentLocale === 'en' ? '/en' : '/'}" class="flex items-center">
				<img src="{base}/images/logos/Logo AIS kratke.svg" alt={m['alt.aiscrHome']()} class="logo-img" />
			</a>
			
			<!-- Menu a ikony zarovnané doprava -->
			<div class="hidden lg:flex items-center">
				<!-- Navigační menu -->
				<nav class="flex items-center" style="gap: 32px;" aria-label={m['nav.main']()}>
					<a href="{base}{getLocalePath()}/#services" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.services']()}</a>
					<a href="{base}{getLocalePath()}/#blog" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.blog']()}</a>
					<a href="{base}{getLocalePath()}/#faq" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.faq']()}</a>
					<a href="{base}{getLocalePath()}/#terms" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.terms']()}</a>
					<a href="{base}{getLocalePath()}/#about" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.about']()}</a>
					<a href="{base}{getLocalePath()}/#contact" class="text-white hover:text-gray-300 transition-colors" style="font-size: 16px;">{m['nav.contact']()}</a>
				</nav>

				<!-- Language switcher -->
				<a
					href={switchHref}
					hreflang={targetLocale}
					data-sveltekit-reload
					aria-label={m['nav.switchLanguage']()}
					onclick={switchLocale}
					class="flex items-center ml-8 mr-4 px-3 py-1 text-white hover:text-gray-300 transition-colors border border-white/30 rounded"
					style="gap: 6px;"
				>
					<Globe size="16" aria-hidden="true" />
					<span class="text-sm font-medium uppercase" lang={targetLocale}>{targetLocale}</span>
				</a>
				
				<!-- Sociální ikony -->
				<div class="flex items-center" style="gap: 12px;">
					<a href="https://www.facebook.com/ArcheologickyInformacniSystem" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.facebook']()}>
						<Facebook size="20" />
					</a>
					<a href="https://cz.linkedin.com/company/ais-cr" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.linkedin']()}>
						<Linkedin size="20" />
					</a>
					<a href="https://www.youtube.com/@aiscr253" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.youtube']()}>
						<Youtube size="20" />
					</a>
					<a href="https://bsky.app/profile/aiscr.bsky.social" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.bluesky']()}>
						<svg width="20" height="20" viewBox="0 0 600 530" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
							<path d="M135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z"/>
						</svg>
					</a>
					<a href="https://github.com/ARUP-CAS" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.github']()}>
						<Github size="20" />
					</a>
				</div>
			</div>

			<!-- Mobile menu button and language switcher -->
			<div class="lg:hidden flex items-center" style="gap: 12px;">
				<a
					href={switchHref}
					hreflang={targetLocale}
					data-sveltekit-reload
					aria-label={m['nav.switchLanguage']()}
					onclick={switchLocale}
					class="flex items-center px-2 py-1 text-white hover:text-gray-300 transition-colors border border-white/30 rounded"
					style="gap: 4px;"
				>
					<Globe size="16" aria-hidden="true" />
					<span class="text-xs font-medium uppercase" lang={targetLocale}>{targetLocale}</span>
				</a>

				<button
					type="button"
					id="mobile-menu-button"
					class="text-white hover:text-gray-300 transition-colors"
					aria-label={mobileMenuOpen ? m['nav.closeMenu']() : m['nav.openMenu']()}
					aria-expanded={mobileMenuOpen}
					aria-controls="mobile-menu"
					onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				>
					{#if mobileMenuOpen}
						<X size="24" aria-hidden="true" />
					{:else}
						<Menu size="24" aria-hidden="true" />
					{/if}
				</button>
			</div>
		</div>

	<!-- Mobile menu -->
		<nav id="mobile-menu" hidden={!mobileMenuOpen} class="lg:hidden border-t border-gray-800 bg-black" aria-label={m['nav.main']()}>
			<div class="px-2 pt-2 pb-3 space-y-1">
				<a href="{base}{getLocalePath()}/#services" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.services']()}</a>
				<a href="{base}{getLocalePath()}/#blog" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.blog']()}</a>
				<a href="{base}{getLocalePath()}/#faq" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.faq']()}</a>
				<a href="{base}{getLocalePath()}/#terms" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.terms']()}</a>
				<a href="{base}{getLocalePath()}/#about" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.about']()}</a>
				<a href="{base}{getLocalePath()}/#contact" class="block px-3 py-2 text-white hover:text-gray-300 font-medium" style="font-size: 16px;" onclick={() => mobileMenuOpen = false}>{m['nav.contact']()}</a>
			</div>
				<!-- Mobile social icons -->
				<div class="px-5 py-3 border-t border-gray-800">
					<div class="flex items-center" style="gap: 12px;">
						<a href="https://www.facebook.com/ArcheologickyInformacniSystem" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.facebook']()}>
							<Facebook size="20" />
						</a>
						<a href="https://cz.linkedin.com/company/ais-cr" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.linkedin']()}>
							<Linkedin size="20" />
						</a>
						<a href="https://www.youtube.com/@aiscr253" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.youtube']()}>
							<Youtube size="20" />
						</a>
						<a href="https://bsky.app/profile/aiscr.bsky.social" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.bluesky']()}>
							<svg width="20" height="20" viewBox="0 0 600 530" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
								<path d="M135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z"/>
							</svg>
						</a>
						<a href="https://github.com/ARUP-CAS" target="_blank" rel="noopener noreferrer" class="text-white hover:text-gray-300 transition-colors" aria-label={m['aria.github']()}>
							<Github size="20" />
						</a>
					</div>
				</div>
			</nav>
	</div>
</header>

<style>
	.header {
		height: 120px;
		transition: height 0.3s ease-in-out;
	}
	
	.header-scrolled {
		height: 60px;
	}
	
	.logo-img {
		height: 60px;
		transition: height 0.3s ease-in-out;
	}
	
	.header-scrolled .logo-img {
		height: 30px;
	}
</style>