<script lang="ts">
	import Link from './Link.svelte';

	let { title = 'Under Construction' } = $props();
</script>

<div class="under-construction">
	<h1>{title}</h1>
	<p>This page is coming soon.</p>
	<Link href="/">← Back to Home</Link>
</div>

<style>
	.under-construction {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 60vh;
		text-align: center;
		padding: var(--spacing-xl);
	}

	h1 {
		font-size: var(--font-size-2xl);
		color: var(--color-text);
		margin-bottom: var(--spacing-md);
	}

	p {
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-xl);
	}

	.under-construction :global(a) {
		color: var(--color-primary);
		text-decoration: none;
	}

	.under-construction :global(a:hover) {
		text-decoration: underline;
	}
</style>
