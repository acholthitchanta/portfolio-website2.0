<script lang="ts">
	import ContributionGraph from '#lib/ContributionGraph.svelte';

	const projects = [
		{
			title: 'Solis and Luna Arts',
			href: 'https://solisandlunaarts.com',
			description:
				'Rebuilt the website for a 501(c)(3) that uses therapeutic arts to bring joy and companionship to patients. Migrated from EJS + Firebase to React, Vite, Node.js, and Supabase, with an admin dashboard for staff to write blog posts and an interactive chapter map.',
			meta: 'June 2026 - Present'
		},
		{
			title: 'Ride Within Reach',
			href: 'https://ridewithinreach.org',
			description:
				'Built the website for a nonprofit expanding mountain bike access for youth in Northwest Arkansas, including program pages, an auto-scrolling sponsor carousel, and ways to donate, partner, and volunteer.',
			meta: 'August 2026'
		},
		{
			title: 'ProViolin',
			href: 'https://github.com/acholthitchanta/ProViolin',
			description:
				'A computer vision application that corrects violin form. 3rd place at the University of Arkansas ACM Hackathon.',
			meta: 'April 2026'
		},
		{
			title: 'Localized',
			href: 'https://github.com/acholthitchanta/localized',
			description:
				'A platform for discovering and supporting local businesses through listings, reviews, and coupons, with authentication and search and filtering. 3rd place at FBLA State Coding & Programming.',
			meta: 'March 2026'
		}
	];
</script>

<svelte:head>
	<title>Projects</title>
</svelte:head>

<div class="layout">
	<ul class="projects">
		{#each projects as project (project.href)}
			<li>
				<a href={project.href} target="_blank" rel="noopener noreferrer" class="project">
					<div class="text">
						<div class="heading">
							<h2>{project.title}</h2>
							<span class="meta">{project.meta}</span>
						</div>
						<p class="description">{project.description}</p>
					</div>
					<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">
						<path d="M7 17 17 7M8 7h9v9" />
					</svg>
				</a>
			</li>
		{/each}
	</ul>

	<ContributionGraph user="acholthitchanta" />
</div>

<style>
	.layout {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 3rem;
		margin: 2rem 0 4rem;
	}

	.projects {
		flex: 0 1 calc(40rem + 2.5rem);
		min-width: 0;
	}

	/* The graph fills the rest of the row and stays in view while the projects scroll. */
	.layout > :global(.graph) {
		flex: 1 1 0;
		min-width: 0;
		position: sticky;
		top: 2rem;
	}

	@media (max-width: 1000px) {
		.layout {
			flex-direction: column;
		}

		.projects {
			flex-basis: auto;
		}

		.layout > :global(.graph) {
			position: static;
			width: 100%;
		}
	}

	.projects {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.project {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 2rem;
		max-width: calc(40rem + 2.5rem);
		min-height: 150px;
		/* padding + matching negative margin keeps the text aligned with the heading */
		padding: 1.25rem;
		margin-inline: -1.25rem;
		border-radius: 0.75rem;
		color: inherit;
		text-decoration: none;
		transition: background-color 0.2s ease;
	}

	.project:hover,
	.project:focus-visible {
		background-color: var(--color-hover);
	}

	.text {
		max-width: 36rem;
	}

	.heading {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		column-gap: 0.75rem;
		row-gap: 0.25rem;
	}

	h2 {
		margin: 0;
		font-size: clamp(1.25rem, 2.5vw, 1.5rem);
	}

	.description {
		margin: 0.5rem 0 0;
		font-size: 1rem;
		line-height: 1.55;
		color: var(--color-muted);
	}

	.meta {
		font-size: 0.875rem;
		color: var(--color-muted);
	}

	.arrow {
		flex: none;
		width: 1.25rem;
		height: 1.25rem;
		margin-top: 0.25rem;
		fill: none;
		stroke: var(--color-secondary);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.2s ease;
	}

	.project:hover .arrow {
		transform: translate(3px, -3px);
	}
</style>
