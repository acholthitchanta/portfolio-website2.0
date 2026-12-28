<script lang="ts">
	const year = new Date().getFullYear();
	const stack = ['SvelteKit', 'TypeScript', 'and Vite'];
</script>

<footer>
	<p>© {year} Faye Cholthitchanta</p>
	<p>Built with {stack.join(', ')}</p>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem 2rem;
		margin-top: 4rem;
		padding-block: 1.5rem;
		border-top: 1px solid var(--color-empty);
		font-size: 0.875rem;
		color: var(--color-muted);
	}

	p {
		margin: 0;
	}
</style>
