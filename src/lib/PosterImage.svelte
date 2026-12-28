<script lang="ts">
	let { src, alt }: { src: string; alt: string } = $props();

	let loaded = $state(false);

	// Catches images that finished loading (e.g. from cache) before the page hydrated,
	// when the onload event has already fired and won't fire again.
	function checkComplete(img: HTMLImageElement) {
		if (img.complete && img.naturalWidth > 0) loaded = true;
	}
</script>

<!-- pulsing gray box the size of the poster until the image arrives, so nothing jumps -->
<div class={['poster', { loaded }]} aria-busy={!loaded}>
	<img
		{src}
		{alt}
		loading="lazy"
		decoding="async"
		onload={() => (loaded = true)}
		onerror={() => (loaded = true)}
		{@attach checkComplete}
	/>
</div>

<style>
	.poster {
		width: 100%;
		height: 100%;
		background: var(--color-empty);
		animation: pulse 1.4s ease-in-out infinite;
	}

	.poster.loaded {
		background: none;
		animation: none;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: var(--poster-position, center); /* parents can override, e.g. top */
		display: block;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.loaded img {
		opacity: 1;
	}

	/* Pulse the background only, so the image itself never flickers. */
	@keyframes pulse {
		50% {
			background: color-mix(in srgb, var(--color-empty) 45%, var(--color-bg));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.poster {
			animation: none;
		}

		img {
			transition: none;
		}
	}
</style>
