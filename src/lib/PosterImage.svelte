<script lang="ts">
	let { src, alt }: { src: string; alt: string } = $props();

	let loaded = $state(false);

	function checkComplete(img: HTMLImageElement) {
		if (img.complete && img.naturalWidth > 0) loaded = true;
	}
</script>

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
		object-position: var(--poster-position, center);
		display: block;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.loaded img {
		opacity: 1;
	}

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
