<script lang="ts">
	import Link from '$lib/components/Link.svelte';
	import SEO from '$lib/components/SEO.svelte';
</script>

<SEO
	title="CoolTables - Google Sheets Addon"
	description="Crafting Innovative Business Solutions. Powerful tools and formulas for Google Sheets."
/>

<section class="hero">
	<img src="/logo.png" alt="CoolTables Logo" class="hero-logo" />
	<h1>CoolTables</h1>
	<p class="tagline">Crafting Innovative Business Solutions</p>
	<p class="description">Powerful tools and formulas for Google Sheets</p>
	<div class="cta-buttons">
		<a
			href="https://workspace.google.com/marketplace/app/cooltables/542146021064"
			class="btn btn-primary"
			target="_blank"
			rel="noopener"
		>
			Get the Addon
		</a>
		<Link href="/formulas" class="btn btn-secondary">Browse Formulas</Link>
	</div>
</section>

<section class="about">
	<h2>About CoolTables</h2>
	<p>
		CoolTables is a Google Sheets addon that brings powerful custom formulas and tools to your
		spreadsheets. Save time with ready-to-use functions for data analysis, formatting, and
		automation.
	</p>
</section>

<section class="testimonials">
	<h2>What Users Say</h2>
	<div class="testimonial-grid">
		<blockquote>
			<p>"CoolTables has saved me hours of work every week."</p>
			<cite>— Happy User</cite>
		</blockquote>
		<blockquote>
			<p>"The formulas collection is exactly what I needed."</p>
			<cite>— Spreadsheet Pro</cite>
		</blockquote>
	</div>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--spacing-2xl) var(--spacing-md);
		min-height: 60vh;
	}

	.hero-logo {
		width: 120px;
		height: auto;
		margin-bottom: var(--spacing-lg);
	}

	h1 {
		font-size: var(--font-size-2xl);
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	.tagline {
		font-size: var(--font-size-xl);
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	.description {
		font-size: var(--font-size-lg);
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-xl);
	}

	.cta-buttons {
		display: flex;
		gap: var(--spacing-md);
		flex-wrap: wrap;
		justify-content: center;
	}

	.cta-buttons :global(.btn) {
		padding: var(--spacing-sm) var(--spacing-lg);
		border-radius: var(--border-radius);
		font-weight: 500;
		transition: background-color var(--transition-fast);
	}

	.cta-buttons :global(.btn-primary) {
		background-color: var(--color-primary);
		color: white;
	}

	.cta-buttons :global(.btn-primary:hover) {
		background-color: var(--color-primary-hover);
		color: white;
	}

	.cta-buttons :global(.btn-secondary) {
		background-color: var(--color-background-alt);
		color: var(--color-text);
		border: 1px solid var(--color-border);
	}

	.cta-buttons :global(.btn-secondary:hover) {
		background-color: var(--color-border);
	}

	@media (max-width: 768px) {
		.hero {
			min-height: 50vh;
			padding: var(--spacing-xl) var(--spacing-md);
		}

		.hero-logo {
			width: 100px;
		}
	}

	@media (max-width: 480px) {
		.hero-logo {
			width: 80px;
		}
	}

	.about,
	.testimonials {
		max-width: 800px;
		margin: 0 auto;
		padding: var(--spacing-xl) var(--spacing-md);
		text-align: center;
	}

	.about h2,
	.testimonials h2 {
		font-size: var(--font-size-xl);
		margin-bottom: var(--spacing-md);
		color: var(--color-text);
	}

	.about p {
		color: var(--color-text-secondary);
		line-height: var(--line-height);
	}

	.testimonial-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: var(--spacing-md);
		margin-top: var(--spacing-md);
	}

	blockquote {
		background: var(--color-background-alt);
		padding: var(--spacing-md);
		border-radius: var(--border-radius);
		border-left: 3px solid var(--color-accent);
		text-align: left;
	}

	blockquote p {
		font-style: italic;
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	blockquote cite {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
	}
</style>
