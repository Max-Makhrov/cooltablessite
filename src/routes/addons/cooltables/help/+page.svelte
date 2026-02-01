<script lang="ts">
	import { SEO } from '$lib/components';
</script>

<SEO title="CoolTables Support" description="Get help with CoolTables Google Sheets addon" />

<main class="help-page">
	<h1>CoolTables Support</h1>
	<p>Need help with CoolTables? Fill out the form below and we'll get back to you.</p>

	<div class="form-container">
		<iframe
			src="https://docs.google.com/forms/d/e/1FAIpQLSc6F3BF6UubtVW_98dSurCyPNYiyUFbRlqHEigUKjjZk2KR5Q/viewform?embedded=true"
			title="CoolTables Support Form"
		>
			Loading…
		</iframe>
	</div>
</main>

<style>
	.help-page {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem 1rem;
		text-align: center;
	}

	h1 {
		margin-bottom: 0.5rem;
	}

	p {
		color: var(--text-secondary, #666);
		margin-bottom: 2rem;
	}

	.form-container {
		display: flex;
		justify-content: center;
	}

	.form-container iframe {
		width: 100%;
		max-width: 640px;
		height: 80vh;
		min-height: 600px;
		border: none;
	}

	@media (max-width: 480px) {
		.help-page {
			padding: 1rem 0.5rem;
		}

		.form-container iframe {
			min-height: 500px;
			height: 70vh;
		}
	}
</style>
