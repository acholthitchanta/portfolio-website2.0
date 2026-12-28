<script lang="ts">
	import linkedin from '#lib/assets/linkedin.svg';
	import github from '#lib/assets/github.svg';
	import discord from '#lib/assets/discord.svg';
	import mail from '#lib/assets/mail.svg';
	import instagram from '#lib/assets/instagram.svg';
	import youtube from '#lib/assets/youtube.svg';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	let theme = $state<'light' | 'dark'>('light');

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	});

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// storage blocked (e.g. private mode); the choice just won't be remembered
		}
	}

	const socials = [
		{ href: 'mailto:fayechol@stanford.edu', label: 'Email', icon: mail },
		{ href: 'https://www.instagram.com/acholthitchanta', label: 'Instagram', icon: instagram },
		{
			href: 'https://www.linkedin.com/in/faye-cholthitchanta-971391363/',
			label: 'LinkedIn',
			icon: linkedin
		},
		{ href: 'https://github.com/acholthitchanta', label: 'GitHub', icon: github },
		{ href: 'https://www.youtube.com/@acholthitchanta', label: 'YouTube', icon: youtube }
	];

	// Mobile menu: the page links fold into a button and slide in from the right when opened.
	let menuOpen = $state(false);

	// Stop the page behind the menu from scrolling while it's open.
	$effect(() => {
		document.body.style.overflow = menuOpen ? 'hidden' : '';
	});

	// Close the menu whenever the page changes.
	$effect(() => {
		page.url.pathname;
		menuOpen = false;
	});

	const pages = [
		{ href: '/', label: 'home' },
		{ href: '/experience', label: 'experience' },
		{ href: '/projects', label: 'projects' },
		{ href: '/gallery', label: 'gallery' }
	];
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menuOpen = false)} />

<nav class={{ open: menuOpen }}>
	<div class="pages" id="nav-pages">
		{#each pages as { href, label } (href)}
			<a
				{href}
				class="page"
				aria-current={(
					href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href)
				)
					? 'page'
					: undefined}
			>
				{label}
			</a>
		{/each}
	</div>

	<div class="links">
		{#each socials as { href, label, icon } (label)}
			<a
				{href}
				class="social"
				aria-label={label}
				target={href.startsWith('mailto:') ? undefined : '_blank'}
				rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
			>
				<!-- drawn as a mask so the icon takes the link's color (and can change it on hover) -->
				<span class="icon" style:--icon="url(&quot;{icon}&quot;)"></span>
			</a>
		{/each}

		<button
			class="theme-toggle"
			onclick={toggleTheme}
			aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
		>
			{#if theme === 'dark'}
				<!-- sun -->
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path
						d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
					/>
				</svg>
			{:else}
				<!-- moon -->
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
				</svg>
			{/if}
		</button>
	</div>

	<button
		class="menu-button"
		aria-label={menuOpen ? 'Close menu' : 'Open menu'}
		aria-expanded={menuOpen}
		aria-controls="nav-pages"
		onclick={() => (menuOpen = !menuOpen)}
	>
		<span></span>
		<span></span>
		<span></span>
	</button>

	{#if menuOpen}
		<!-- tapping outside the menu closes it; sits above the social icons so they dim too -->
		<button class="scrim" aria-label="Close menu" tabindex="-1" onclick={() => (menuOpen = false)}
		></button>
	{/if}
</nav>

<style>
	nav {
		position: relative;
		z-index: 1000; /* nav and its mobile menu sit above all page content */
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem 2rem;
		padding-block: 1.25rem;
	}

	.links {
		display: flex;
		align-items: center;
		gap: clamp(1.25rem, 4vw, 2rem);
	}

	.pages {
		display: flex;
		align-items: center;
		gap: clamp(1.25rem, 4vw, 2rem);
	}

	.page {
		font-size: 1.125rem;
		color: var(--color-text);
		text-decoration: none;
	}

	.page:hover {
		color: var(--color-secondary-dark);
		opacity: 1;
	}

	.page[aria-current='page'] {
		text-decoration: underline;
		text-underline-offset: 0.3em;
	}

	a {
		display: flex;
		transition:
			opacity 0.15s ease,
			color 0.15s ease;
	}

	a:hover {
		opacity: 0.6;
	}

	.social {
		color: var(--color-text);
	}

	.social:hover {
		color: var(--color-secondary-dark);
		opacity: 1;
	}

	.icon {
		display: block;
		width: 18px;
		height: 18px;
		background-color: currentColor;
		mask: var(--icon) center / contain no-repeat;
	}

	.theme-toggle {
		display: flex;
		padding: 0;
		border: none;
		background: none;
		color: var(--color-text);
		cursor: pointer;
		transition: color 0.15s ease;
	}

	.theme-toggle:hover {
		color: var(--color-secondary-dark);
	}

	.theme-toggle svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.menu-button,
	.scrim {
		display: none;
	}

	@media (max-width: 700px) {
		nav {
			flex-wrap: nowrap;
		}

		.links {
			gap: 1rem;
		}

		.icon,
		.theme-toggle svg {
			width: 15px;
			height: 15px;
		}

		/* Hamburger that turns into an X when open. */
		.menu-button {
			display: flex;
			flex-direction: column;
			justify-content: center;
			gap: 5px;
			width: 28px;
			height: 28px;
			padding: 0;
			border: none;
			background: none;
			color: var(--color-text);
			cursor: pointer;
		}

		.menu-button span {
			display: block;
			height: 2px;
			border-radius: 1px;
			background: currentColor;
			transition:
				transform 0.25s ease,
				opacity 0.2s ease;
		}

		.open .menu-button span:nth-child(1) {
			transform: translateY(7px) rotate(45deg);
		}
		.open .menu-button span:nth-child(2) {
			opacity: 0;
		}
		.open .menu-button span:nth-child(3) {
			transform: translateY(-7px) rotate(-45deg);
		}

		/* The page links become a panel that slides in from the right edge. */
		.pages {
			position: fixed;
			top: 0;
			right: 0;
			bottom: 0;
			width: min(80vw, 300px);
			flex-direction: column;
			align-items: stretch;
			gap: 0;
			padding: 5rem 2rem 2rem; /* top padding clears the close button */
			background: var(--color-bg);
			border-left: 1px solid var(--color-empty); /* edge stays visible in dark mode */
			box-shadow: -8px 0 24px rgb(0 0 0 / 0.15);
			z-index: 2;
			transform: translateX(100%);
			visibility: hidden;
			transition:
				transform 0.3s ease,
				visibility 0s linear 0.3s;
		}

		.open .pages {
			transform: translateX(0);
			visibility: visible;
			transition:
				transform 0.3s ease,
				visibility 0s;
		}

		/* Keep the button above the panel so it doubles as the close button. */
		.menu-button {
			position: relative;
			z-index: 3;
		}

		.page {
			padding-block: 0.75rem;
			font-size: 1.5rem;
		}

		.scrim {
			display: block;
			position: fixed;
			inset: 0;
			z-index: 1; /* above the social icons, below the menu panel */
			padding: 0;
			border: none;
			background: rgb(0 0 0 / 0.2);
			cursor: default;
		}
	}

	@media (max-width: 700px) and (prefers-reduced-motion: reduce) {
		.pages,
		.open .pages,
		.menu-button span {
			transition: none;
		}
	}
</style>
