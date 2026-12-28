<script lang="ts">
	import { posters } from '#lib/posters.ts';
</script>

<svelte:head>
	<title>GALLERY</title>
</svelte:head>
<div class="grid">
	{#each posters as poster (poster.src)}
		<img src={poster.src} alt={poster.alt} loading="lazy" />
	{/each}
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 20px;
		margin-bottom: 3rem;
	}

	img {
		width: 100%;
		aspect-ratio: 1280 / 1978;
		object-fit: cover;
		display: block;
		transition: transform 0.1s ease;
	}

	img:hover {
		transform: scale(1.05);
		position: relative;
		z-index: 1; /* sit above neighbors while enlarged */
	}

	/* On phones, two posters per row. */
	@media (max-width: 700px) {
		.grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 12px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
