<script lang="ts">
	import { onMount } from 'svelte';
	import {
		getContributions,
		type Contribution,
		type ContributionData
	} from '#lib/contributions.ts';

	let { user }: { user: string } = $props();

	// 'loading' shows the placeholder grid; null means the service failed, so the graph is hidden.
	let data = $state<ContributionData | null | 'loading'>('loading');

	// Fetch in the browser after the page has shown, so the projects never wait on GitHub.
	onMount(() => {
		let cancelled = false;
		getContributions(user).then((result) => {
			if (!cancelled) data = result;
		});
		return () => (cancelled = true);
	});

	const contributions = $derived(data && data !== 'loading' ? data.contributions : []);
	const total = $derived(data && data !== 'loading' ? data.total : 0);

	const parse = (date: string) => new Date(`${date}T00:00:00Z`);
	const fmt = (date: string, opts: Intl.DateTimeFormatOptions) =>
		parse(date).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });

	// Group days into Sunday-first weeks, padding the first week so days line up.
	const weeks = $derived.by(() => {
		const result: (Contribution | null)[][] = [];
		if (!contributions.length) return result;
		let week: (Contribution | null)[] = Array(parse(contributions[0].date).getUTCDay()).fill(null);
		for (const day of contributions) {
			week.push(day);
			if (week.length === 7) {
				result.push(week);
				week = [];
			}
		}
		if (week.length) result.push(week);
		return result;
	});

	// Label a week with its month when the 1st of that month falls in it.
	const monthLabel = (week: (Contribution | null)[]) => {
		const first = week.find((d) => d && d.date.endsWith('-01'));
		return first ? fmt(first.date, { month: 'short' }) : '';
	};

	// If the graph is too wide to fit it scrolls sideways; start at the most recent weeks.
	let weeksEl = $state<HTMLDivElement>();
	$effect(() => {
		weeks; // re-run once the real squares render
		if (weeksEl) weeksEl.scrollLeft = weeksEl.scrollWidth;
	});

	let tooltip = $state<{ text: string; x: number; y: number } | null>(null);

	function show(e: MouseEvent, day: Contribution) {
		const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
		const n = day.count;
		tooltip = {
			text: `${n === 0 ? 'No' : n} contribution${n === 1 ? '' : 's'} on ${fmt(day.date, { month: 'short', day: 'numeric' })}`,
			x: rect.left + rect.width / 2,
			y: rect.top
		};
	}
</script>

{#if data === 'loading'}
	<!-- placeholder the same size as the real graph, so nothing jumps when it loads -->
	<aside class="graph skeleton" aria-busy="true" aria-label="Loading GitHub contributions">
		<span class="summary placeholder-text"></span>
		<div class="weeks" bind:this={weeksEl}>
			{#each Array(53) as _, i (i)}
				<div class="week">
					{#each Array(7) as _, j (j)}
						<span class="day"></span>
					{/each}
				</div>
			{/each}
		</div>
		<div class="legend"><span class="placeholder-text short"></span></div>
	</aside>
{:else if data}
	<aside class="graph">
		<a class="summary" href="https://github.com/{user}" target="_blank" rel="noopener noreferrer">
			{total} contributions in the last year
		</a>

		<div
			class="weeks"
			bind:this={weeksEl}
			role="img"
			aria-label="{total} GitHub contributions in the last year"
		>
			{#each weeks as week, i (i)}
				<div class="week">
					<span class="month">{monthLabel(week)}</span>
					{#each week as day, j (j)}
						{#if day}
							<!-- tooltip is visual only; the graph's aria-label covers screen readers -->
							<!-- svelte-ignore a11y_no_static_element_interactions -->
							<span
								class="day"
								data-level={day.level}
								onmouseenter={(e) => show(e, day)}
								onmouseleave={() => (tooltip = null)}
							></span>
						{:else}
							<span class="day empty"></span>
						{/if}
					{/each}
				</div>
			{/each}
		</div>

		<div class="legend" aria-hidden="true">
			less
			{#each [0, 1, 2, 3, 4] as level (level)}
				<span class="day" data-level={level}></span>
			{/each}
			more
		</div>
	</aside>
{/if}

{#if tooltip}
	<div class="tooltip" style:left="{tooltip.x}px" style:top="{tooltip.y}px">
		{tooltip.text}
	</div>
{/if}

<style>
	.graph {
		--cell: 11px;
		--cell-gap: 3px;
		font-size: 0.75rem;
		color: var(--color-muted);
	}

	.summary {
		display: block;
		margin-bottom: 0.75rem;
		color: inherit;
		text-decoration: none;
	}

	.summary:hover {
		color: var(--color-secondary-dark);
	}

	/* One column per week, oldest on the left, like GitHub. Scrolls sideways if it doesn't fit. */
	.weeks {
		display: flex;
		gap: var(--cell-gap);
		padding-top: 1.25rem; /* room for month labels */
		overflow-x: auto;
		scrollbar-width: thin;
	}

	.week {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--cell-gap);
	}

	.month {
		position: absolute;
		left: 0;
		bottom: calc(100% + 0.35rem);
		line-height: 1;
		white-space: nowrap;
	}

	.day {
		width: var(--cell);
		height: var(--cell);
		border-radius: 2px;
		background: var(--color-empty);
	}

	.day.empty {
		background: transparent;
	}

	.day[data-level='1'] {
		background: color-mix(in srgb, var(--color-secondary) 30%, var(--color-bg));
	}
	.day[data-level='2'] {
		background: color-mix(in srgb, var(--color-secondary) 55%, var(--color-bg));
	}
	.day[data-level='3'] {
		background: color-mix(in srgb, var(--color-secondary) 80%, var(--color-bg));
	}
	.day[data-level='4'] {
		background: var(--color-secondary);
	}

	.weeks .day:not(.empty):hover {
		outline: 1px solid var(--color-text);
		outline-offset: 1px;
	}

	.legend {
		display: flex;
		align-items: center;
		gap: var(--cell-gap);
		margin-top: 0.75rem;
	}

	.tooltip {
		position: fixed;
		transform: translate(-50%, calc(-100% - 6px));
		padding: 0.35rem 0.6rem;
		border-radius: 0.4rem;
		background: var(--color-text);
		color: var(--color-bg);
		font-size: 0.75rem;
		white-space: nowrap;
		pointer-events: none;
		z-index: 10;
	}

	/* Loading placeholder: gray squares and bars that gently pulse. */
	.skeleton .day,
	.placeholder-text {
		background: var(--color-empty);
		animation: pulse 1.4s ease-in-out infinite;
	}

	.placeholder-text {
		display: block;
		width: 14rem;
		max-width: 100%;
		height: 0.9rem;
		border-radius: 0.25rem;
	}

	.placeholder-text.short {
		width: 7rem;
		height: var(--cell);
	}

	@keyframes pulse {
		50% {
			opacity: 0.45;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.skeleton .day,
		.placeholder-text {
			animation: none;
		}
	}
</style>
