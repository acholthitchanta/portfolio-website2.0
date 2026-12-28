<script lang="ts">
	import { posters } from '#lib/posters.ts';
	import PosterImage from '#lib/PosterImage.svelte';

	const MIN_ITEM_WIDTH = 200;
	const EXTRA_POSTERS = 1;
	const MIN_VISIBLE = 2;
	const INTERVAL_MS = 2500;

	let availableWidth = $state(0);
	let startIndex = $state(0);
	let animate = $state(true);

	const GAP = $derived(availableWidth < 600 ? 10 : 20);

	const visibleCount = $derived(
		Math.max(
			MIN_VISIBLE,
			Math.floor((availableWidth + GAP) / (MIN_ITEM_WIDTH + GAP)) + EXTRA_POSTERS
		)
	);
	const itemWidth = $derived(
		availableWidth ? (availableWidth - (visibleCount - 1) * GAP) / visibleCount : MIN_ITEM_WIDTH
	);
	const canScroll = $derived(posters.length > visibleCount);

	const extended = $derived(
		canScroll
			? [...posters.slice(-visibleCount), ...posters, ...posters.slice(0, visibleCount)]
			: posters
	);

	$effect(() => {
		const count = visibleCount;
		animate = false;
		startIndex = canScroll ? count : 0;
	});

	$effect(() => {
		void itemWidth;
		animate = false;
	});

	$effect(() => {
		if (!canScroll) return;
		const id = setInterval(() => {
			if (startIndex >= posters.length + visibleCount) {
				animate = false;
				startIndex = visibleCount;
				return;
			}
			startIndex += 1;
		}, INTERVAL_MS);
		return () => clearInterval(id);
	});

	$effect(() => {
		if (animate) return;
		let inner = 0;
		const outer = requestAnimationFrame(() => {
			inner = requestAnimationFrame(() => (animate = true));
		});
		return () => {
			cancelAnimationFrame(outer);
			cancelAnimationFrame(inner);
		};
	});

	function handleTransitionEnd(e: TransitionEvent) {
		if (e.target !== e.currentTarget || !canScroll) return;
		if (startIndex >= posters.length + visibleCount) {
			animate = false;
			startIndex = visibleCount;
		}
	}
</script>

<div class="viewport" bind:clientWidth={availableWidth} role="region" aria-label="Posters">
		<div
			class="track"
			style:--item-width="{itemWidth}px"
			style:--gap="{GAP}px"
			style:transform="translateX(-{startIndex * (itemWidth + GAP)}px)"
			style:transition={animate ? undefined : 'none'}
			ontransitionend={handleTransitionEnd}
		>
			{#each extended as poster, i (`${poster.src}-${i}`)}
				<div class="item">
					<PosterImage src={poster.src} alt={poster.alt} />
				</div>
			{/each}
		</div>
</div>

<style>
	.viewport {
		width: 100%;
		overflow: hidden;
		margin-top: 2rem;
	}

	.track {
		display: flex;
		align-items: flex-start;
		gap: var(--gap);
		transition: transform 0.5s ease;
	}

	.item {
		flex: none;
		width: var(--item-width);
		height: calc(var(--item-width) * 1978 / 1280);
		overflow: hidden;
	}
</style>
