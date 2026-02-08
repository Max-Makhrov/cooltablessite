<script lang="ts">
	import type { PageData } from './$types';
	import FormulaCard from '$lib/components/FormulaCard.svelte';
	import { searchFormulas } from '$lib/formulas';

	let { data }: { data: PageData } = $props();

	let query = $state('');
	let filteredFormulas = $derived(searchFormulas(data.formulas, query));
</script>

<svelte:head>
	<title>Formulas Collection | CoolTables</title>
	<meta name="description" content="Browse and copy useful Google Sheets formulas" />
</svelte:head>

<div class="formulas-page">
	<header class="page-header">
		<h1>Formulas Collection</h1>
		<p>Browse and copy useful Google Sheets formulas</p>
	</header>

	<div class="search-bar">
		<input
			type="search"
			placeholder="Search formulas..."
			aria-label="Search formulas"
			bind:value={query}
			class="search-input"
		/>
		<span class="results-count">{filteredFormulas.length} formulas</span>
	</div>

	<div class="formulas-grid">
		{#each filteredFormulas as formula, i (formula.name + i)}
			<FormulaCard {formula} />
		{/each}
	</div>

	{#if filteredFormulas.length === 0}
		<p class="no-results">No formulas found matching "{query}"</p>
	{/if}
</div>

<style>
	.formulas-page {
		max-width: var(--max-width);
		margin: 0 auto;
		padding: var(--spacing-lg);
	}

	.page-header {
		text-align: center;
		margin-bottom: var(--spacing-xl);
	}

	.page-header h1 {
		font-size: var(--font-size-2xl);
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	.page-header p {
		color: var(--color-text-secondary);
	}

	.search-bar {
		display: flex;
		align-items: center;
		gap: var(--spacing-md);
		margin-bottom: var(--spacing-xl);
		flex-wrap: wrap;
	}

	.search-input {
		flex: 1;
		min-width: 200px;
		padding: var(--spacing-md);
		font-size: var(--font-size-base);
		border: 1px solid var(--color-border);
		border-radius: var(--border-radius);
		transition: border-color var(--transition-fast);
	}

	.search-input:focus {
		border-color: var(--color-primary);
		outline: 2px solid var(--color-primary);
		outline-offset: -1px;
	}

	.results-count {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
	}

	.formulas-grid {
		columns: 280px;
		column-gap: var(--spacing-lg);
	}

	.no-results {
		text-align: center;
		color: var(--color-text-secondary);
		padding: var(--spacing-xl);
	}
</style>
