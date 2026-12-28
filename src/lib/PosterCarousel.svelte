<script lang="ts">
	import { posters } from '#lib/posters.ts';

	const MIN_ITEM_WIDTH = 200; // posters stretch above this to fill the full width
	const EXTRA_POSTERS = 1; // squeeze in this many more posters than would fit at MIN_ITEM_WIDTH
	const MIN_VISIBLE = 2; // always show at least this many posters, even on phones
	const INTERVAL_MS = 2500;

	let availableWidth = $state(0);
	let startIndex = $state(0);
	let animate = $state(true);

	// Tighter spacing on small screens.
	const GAP = $derived(availableWidth < 600 ? 10 : 20);

	const visibleCount = $derived(
		Math.max(
			MIN_VISIBLE,
			Math.floor((availableWidth + GAP) / (MIN_ITEM_WIDTH + GAP)) + EXTRA_POSTERS
		)
	);
	// Size posters so exactly `visibleCount` of them fill the row edge to edge.
	const itemWidth = $derived(
		availableWidth ? (availableWidth - (visibleCount - 1) * GAP) / visibleCount : MIN_ITEM_WIDTH
	);
	const canScroll = $derived(posters.length > visibleCount);

	// Clone a screen's worth of posters onto each end so the loop looks seamless.
	const extended = $derived(
		canScroll
			? [...posters.slice(-visibleCount), ...posters, ...posters.slice(0, visibleCount)]
			: posters
	);

	// When the number of visible posters changes, jump (no animation) to the first real poster.
	$effect(() => {
		const count = visibleCount;
		animate = false;
		startIndex = canScroll ? count : 0;
	});

	// Auto-advance.
	$effect(() => {
		if (!canScroll) return;
		const id = setInterval(() => {
			// If the end-of-loop transitionend was missed (e.g. tab was in the background), snap back.
			if (startIndex >= posters.length + visibleCount) {
				animate = false;
				startIndex = visibleCount;
				return;
			}
			startIndex += 1;
		}, INTERVAL_MS);
		return () => clearInterval(id);
	});

	// After a no-animation jump, turn the transition back on once the browser has painted.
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
		// We've slid onto the clones at the end; snap back to the matching real posters.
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
					<img src={poster.src} alt={poster.alt} loading="lazy" />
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
		gap: var(--gap);
		transition: transform 0.5s ease;
	}

	.item {
		flex: 0 0 var(--item-width);
		aspect-ratio: 1280 / 1978; /* matches the poster files, so nothing gets cropped */
		overflow: hidden;
	}

	.item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	/* On phones, use a shorter shape so the carousel doesn't take up as much height.
	   This trims a little off the top and bottom of each poster. */
	@media (max-width: 700px) {
		.item {
			aspect-ratio: 1 / 1;
		}

		/* most posters have their title at the top, so trim from the bottom instead */
		.item img {
			object-position: top;
		}
	}
</style>
