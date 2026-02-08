<script lang="ts">
	import Carousel from '$lib/components/Carousel.svelte';
	import Link from '$lib/components/Link.svelte';
	import SEO from '$lib/components/SEO.svelte';

	const demoImages = [
		{ src: '/add_on_demo_1.png', alt: 'CoolTables demo - Main interface' },
		{ src: '/add_on_demo_2.png', alt: 'CoolTables demo - Features' },
		{ src: '/add_on_demo_3.png', alt: 'CoolTables demo - Results' }
	];
</script>

<SEO
	title="CoolTables Addon for Google Sheets"
	description="CoolTables is a Google Sheets addon with powerful custom formulas and tools for data analysis, formatting, and automation."
/>

<section class="hero">
	<img src="/logo.png" alt="CoolTables Logo" class="hero-logo" />
	<h1>CoolTables Addon</h1>
	<p class="tagline">Powerful Tools for Google Sheets</p>
	<p class="description">Custom formulas and automation to supercharge your spreadsheets</p>
	<a
		href="https://workspace.google.com/marketplace/app/cooltables/542146021064"
		class="btn btn-primary"
		target="_blank"
		rel="noopener"
	>
		Install from Marketplace
	</a>
</section>

<section class="demo">
	<h2>See it in Action</h2>
	<Carousel images={demoImages} />
</section>

<section class="features">
	<h2>Features</h2>
	<p class="features-intro">
		CoolTables automates your Google Sheets™ workflows.
		<a
			href="https://workspace.google.com/marketplace/app/cooltables/542146021064"
			target="_blank"
			rel="noopener">Get it on the Marketplace →</a
		>
	</p>
	<div class="features-grid">
		<div class="feature-card">
			<h3>Sheets to BigQuery</h3>
			<p>
				Load data effortlessly from Google Sheets™ to BigQuery with a smooth, user-friendly process.
			</p>
		</div>
		<div class="feature-card">
			<h3>Task History</h3>
			<p>
				Save your settings and repeat tasks easily via the add-on menu. All tasks stored securely in
				Firestore.
			</p>
		</div>
		<div class="feature-card">
			<h3>Range to Image</h3>
			<p>
				Convert any cell range into a high-resolution screenshot—perfect for sharing and
				presentations.
			</p>
		</div>
	</div>
</section>

<section class="links">
	<Link href="/addons/cooltables/help">Get Help</Link>
	<Link href="/addons/cooltables/privacy-policy">Privacy Policy</Link>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--spacing-2xl) var(--spacing-md);
		min-height: 50vh;
	}

	.hero-logo {
		width: 100px;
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

	.btn {
		padding: var(--spacing-sm) var(--spacing-lg);
		border-radius: var(--border-radius);
		font-weight: 500;
		transition: background-color var(--transition-fast);
	}

	.btn-primary {
		background-color: var(--color-primary);
		color: white;
	}

	.btn-primary:hover {
		background-color: var(--color-primary-hover);
		color: white;
	}

	.demo {
		padding: var(--spacing-xl) var(--spacing-md);
		max-width: 700px;
		margin: 0 auto;
	}

	.demo h2 {
		text-align: center;
		margin-bottom: var(--spacing-lg);
		color: var(--color-text);
	}

	.features {
		padding: var(--spacing-xl) var(--spacing-md);
		max-width: 900px;
		margin: 0 auto;
	}

	.features h2 {
		text-align: center;
		margin-bottom: var(--spacing-sm);
		color: var(--color-text);
	}

	.features-intro {
		text-align: center;
		margin-bottom: var(--spacing-lg);
		color: var(--color-text-secondary);
	}

	.features-intro a {
		color: var(--color-primary);
	}

	.features-intro a:hover {
		text-decoration: underline;
	}

	.features-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: var(--spacing-lg);
	}

	.feature-card {
		background: var(--color-surface);
		padding: var(--spacing-lg);
		border-radius: var(--border-radius);
		border: 1px solid var(--color-border);
	}

	.feature-card h3 {
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	.feature-card p {
		color: var(--color-text-secondary);
		font-size: var(--font-size-base);
		line-height: var(--line-height);
	}

	.links {
		display: flex;
		justify-content: center;
		gap: var(--spacing-lg);
		padding: var(--spacing-lg) var(--spacing-md);
	}

	.links :global(a) {
		color: var(--color-primary);
	}

	.links :global(a:hover) {
		text-decoration: underline;
	}
</style>
