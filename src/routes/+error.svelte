<script lang="ts">
	import Link from '$lib/components/Link.svelte';
	import { page } from '$app/state';
</script>

<div class="error-page">
	<h1>{page.status}</h1>
	<p>{page.error?.message || 'Page not found'}</p>
	<Link href="/">← Back to Home</Link>
</div>

<style>
	.error-page {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 60vh;
		text-align: center;
		padding: var(--spacing-xl);
	}

	h1 {
		font-size: var(--font-size-4xl);
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	p {
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-xl);
		font-size: var(--font-size-lg);
	}

	.error-page :global(a) {
		color: var(--color-primary);
		text-decoration: none;
	}

	.error-page :global(a:hover) {
		text-decoration: underline;
	}
</style>
