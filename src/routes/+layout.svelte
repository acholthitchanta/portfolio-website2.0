<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '../lib/styles/global.css';
	import Nav from '#lib/Nav.svelte';
	import Footer from '#lib/Footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="shell">
	<Nav />

	<main>
		{@render children()}
	</main>

	<Footer />
</div>

<style>
	/* Keeps the footer at the bottom of the window on short pages. */
	.shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	main {
		flex: 1;
	}
</style>
