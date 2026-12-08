<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { onMount, tick } from 'svelte';

	let { shouldOpen = $bindable(false) } = $props<{ shouldOpen?: boolean }>();
	let showBanner = $state(false);
	let dialogEl = $state<HTMLElement>();
	// Element the banner was opened from (footer link) – focus returns there on close
	let returnFocusTo: HTMLElement | null = null;

	onMount(() => {
		// Zkontrolujeme, zda už uživatel vyjádřil svůj souhlas/nesouhlas
		const cookieConsent = localStorage.getItem('cookieConsent');
		if (cookieConsent === null) {
			// Pokud nemá uložené nastavení, zobrazíme banner
			showBanner = true;
		}
	});
	
	// Sledujeme shouldOpen prop a otevíráme banner
	$effect(() => {
		if (shouldOpen) {
			returnFocusTo = document.activeElement as HTMLElement | null;
			showBanner = true;
			shouldOpen = false; // Reset
			tick().then(() => dialogEl?.focus());
		}
	});

	function closeBanner() {
		showBanner = false;
		returnFocusTo?.focus();
		returnFocusTo = null;
	}

	function acceptCookies() {
		localStorage.setItem('cookieConsent', 'accepted');
		closeBanner();
		
		// Aktivovat Google Analytics
		if (typeof gtag !== 'undefined') {
			gtag('consent', 'update', {
				'analytics_storage': 'granted'
			});
		}
	}

	function rejectCookies() {
		localStorage.setItem('cookieConsent', 'rejected');
		closeBanner();
		
		// Zajistit, že GA zůstane vypnuté
		if (typeof gtag !== 'undefined') {
			gtag('consent', 'update', {
				'analytics_storage': 'denied'
			});
		}
	}
</script>

{#if showBanner}
	<div class="fixed inset-0 z-50 flex items-end justify-center p-4 pointer-events-none">
		<div
			bind:this={dialogEl}
			role="dialog"
			aria-modal="false"
			aria-labelledby="cookie-banner-title"
			aria-describedby="cookie-banner-description"
			tabindex="-1"
			class="pointer-events-auto w-full max-w-4xl bg-white rounded-lg shadow-2xl border-2 border-black"
			style="font-family: 'Roboto', sans-serif;"
		>
			<div class="p-6 md:p-8">
				<h2 id="cookie-banner-title" class="text-2xl font-bold mb-4 text-black" style="font-family: 'Roboto Slab', serif;">
					{m['cookies.title']()}
				</h2>
				<div id="cookie-banner-description" class="text-black leading-relaxed mb-6" style="font-size: 16px;">
					{@html m['cookies.description']()}
				</div>
				<div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
					<button
						type="button"
						onclick={acceptCookies}
						class="px-6 py-3 bg-[#C6362E] text-white font-medium hover:bg-[#A02D26] transition-colors"
						style="font-family: 'Roboto', sans-serif;"
					>
						{m['cookies.accept']()}
					</button>
					<button
						type="button"
						onclick={rejectCookies}
						class="px-6 py-3 bg-white text-black border-2 border-black font-medium hover:bg-gray-100 transition-colors"
						style="font-family: 'Roboto', sans-serif;"
					>
						{m['cookies.reject']()}
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	/* Animace pro zobrazení banneru */
	@keyframes slideUp {
		from {
			transform: translateY(100%);
			opacity: 0;
		}
		to {
			transform: translateY(0);
			opacity: 1;
		}
	}

	.fixed {
		animation: slideUp 0.3s ease-out;
	}
</style>

