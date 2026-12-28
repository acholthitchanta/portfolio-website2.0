<script lang="ts">
	type Entry = {
		title: string;
		org: string;
		dates: string;
		description?: string;
	};

	const work: Entry[] = [
		{
			title: 'Incoming Software Engineer Intern',
			org: 'J.B. Hunt · Lowell, AR',
			dates: 'Summer 2027'
		},
		{
			title: 'Chief Tech and Impact Officer',
			org: 'Solis and Luna Arts · Los Angeles, CA',
			dates: 'Dec 2025 – Present',
			description:
				"Maintain and develop the organization's website and digital infrastructure, improving usability and performance. Design digital outreach materials and analyze growth metrics to support engagement strategy."
		},
		{
			title: 'Research Assistant',
			org: 'MonArk Quantum Foundry, University of Arkansas · Fayetteville, AR',
			dates: 'Aug 2025 – Mar 2026',
			description:
				'Developed software for an autonomous 2D materials processing pipeline. Built control interfaces for exfoliator and gantry robots with Python and Flask, integrated Arduino, Teknic ClearCore, and Duet 3D controllers, and used ScopeFoundry to connect lab hardware to real-time control software.'
		}
	];

	const education: Entry[] = [
		{
			title: 'Stanford University',
			org: 'B.S. in Computer Science · Stanford, CA',
			dates: 'Sept 2026 – June 2030'
		}
	];

	const sections = [
		{ heading: 'Education', entries: education },
		{ heading: 'Work', entries: work }
	];
</script>

<svelte:head>
	<title>Experience</title>
</svelte:head>

{#each sections as section (section.heading)}
	<section>
		<h2>{section.heading}</h2>
		<ul class="entries">
			{#each section.entries as entry (entry.title)}
				<li>
					<div class="entry">
						<div class="row">
							<h3>{entry.title}</h3>
							<span class="dates">{entry.dates}</span>
						</div>
						<p class="org">{entry.org}</p>
						{#if entry.description}
							<p class="description">{entry.description}</p>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</section>
{/each}

<style>
	section {
		margin-top: 2rem;
	}

	h2 {
		margin: 0 0 0.5rem;
		font-size: 1rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--color-muted);
	}

	/* A thin line (same as the footer's) separates Education from Work. */
	section + section {
		max-width: 50rem;
		padding-top: 2rem;
		border-top: 1px solid var(--color-empty);
	}

	.entries {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.entry {
		display: flex;
		flex-direction: column;
		justify-content: center;
		max-width: calc(50rem + 2.5rem);
		/* padding + matching negative margin keeps the text aligned with the heading */
		padding: 1.25rem;
		margin-inline: -1.25rem;
		border-radius: 0.75rem;
		transition: background-color 0.2s ease;
	}


	.row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.25rem 1rem;
	}

	h3 {
		margin: 0;
		font-size: clamp(1.25rem, 2.5vw, 1.5rem);
	}

	.dates,
	.org {
		font-size: 0.875rem;
		color: var(--color-muted);
	}

	.org {
		margin: 0.25rem 0 0;
	}

	.description {
		margin: 0.5rem 0 0;
		font-size: 1rem;
		line-height: 1.55;
		color: var(--color-muted);
	}

	@media (max-width: 600px) {
		.entry {
			padding: 1rem;
			margin-inline: -1rem;
		}
	}
</style>
