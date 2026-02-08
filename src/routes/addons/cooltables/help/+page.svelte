<script lang="ts">
	import { SEO } from '$lib/components';
</script>

<SEO title="CoolTables Support" description="Get help with CoolTables Google Sheets addon" />

<div class="help-page">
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
</div>

<style>
	.help-page {
		max-width: 800px;
		margin: 0 auto;
		padding: var(--spacing-xl) var(--spacing-md);
		text-align: center;
	}

	h1 {
		margin-bottom: var(--spacing-sm);
	}

	p {
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-xl);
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
			padding: var(--spacing-md) var(--spacing-sm);
		}

		.form-container iframe {
			min-height: 500px;
			height: 70vh;
		}
	}
</style>
