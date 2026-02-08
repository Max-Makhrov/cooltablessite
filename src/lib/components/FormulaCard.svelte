<script lang="ts">
	import Link from './Link.svelte';
	import type { Formula } from '$lib/formulas';

	interface Props {
		formula: Formula;
	}

	let { formula }: Props = $props();
	let copied = $state(false);

	function isValidImageUrl(url: string | undefined): boolean {
		if (!url) return false;
		return url.startsWith('http://') || url.startsWith('https://');
	}

	function copyFormula() {
		navigator.clipboard.writeText(formula.definition);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<article class="formula-card">
	{#if isValidImageUrl(formula.image)}
		<img src={formula.image} alt={formula.name} class="formula-image" />
	{/if}

	<div class="formula-content">
		<div class="formula-header">
			<h3 class="formula-name">{formula.name}</h3>
			{#if formula.category}
				<span class="formula-category">{formula.category}</span>
			{/if}
		</div>

		{#if formula.parameters}
			<code class="formula-parameters">{formula.parameters}</code>
		{/if}

		{#if formula.usage}
			<p class="formula-description">{formula.usage}</p>
		{/if}

		<div class="formula-actions">
			<button class="btn btn-copy" onclick={copyFormula}>
				{copied ? 'Copied!' : 'Copy'}
			</button>
			{#if formula.spreadsheet}
				<Link href={formula.spreadsheet} class="btn btn-open">Open Sheet</Link>
			{/if}
		</div>
	</div>
</article>

<style>
	.formula-card {
		background: var(--color-background);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius);
		overflow: hidden;
		transition: box-shadow var(--transition-normal);
		break-inside: avoid;
		margin-bottom: var(--spacing-lg);
	}

	.formula-card:hover {
		box-shadow: var(--shadow-sm);
	}

	.formula-image {
		width: 100%;
		height: auto;
		background: var(--color-background-alt);
	}

	.formula-content {
		padding: var(--spacing-md);
	}

	.formula-header {
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		margin-bottom: var(--spacing-sm);
		flex-wrap: wrap;
	}

	.formula-name {
		font-size: var(--font-size-xl);
		font-weight: 600;
		color: var(--color-text);
	}

	.formula-category {
		font-size: var(--font-size-xs);
		background: transparent;
		color: var(--color-accent-text);
		padding: 2px 8px;
		border-radius: 12px;
		border: 1px solid var(--color-accent-text);
	}

	.formula-parameters {
		display: block;
		font-size: var(--font-size-sm);
		background: var(--color-background-alt);
		padding: var(--spacing-sm);
		border-radius: var(--border-radius);
		margin-bottom: var(--spacing-sm);
		overflow-x: auto;
		white-space: nowrap;
	}

	.formula-description {
		font-size: var(--font-size-sm);
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-md);
		line-height: var(--line-height);
	}

	.formula-actions {
		display: flex;
		gap: var(--spacing-sm);
	}

	.formula-actions :global(.btn) {
		padding: var(--spacing-sm) var(--spacing-md);
		font-size: var(--font-size-sm);
		border-radius: var(--border-radius);
		cursor: pointer;
		transition: background var(--transition-fast);
	}

	.formula-actions :global(.btn-copy) {
		background: var(--color-primary);
		color: white;
		border: none;
	}

	.formula-actions :global(.btn-copy:hover) {
		background: var(--color-primary-hover);
	}

	.formula-actions :global(.btn-open) {
		background: transparent;
		border: 1px solid var(--color-border);
		color: var(--color-text);
	}

	.formula-actions :global(.btn-open:hover) {
		background: var(--color-background-alt);
	}
</style>
