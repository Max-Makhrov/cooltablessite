<script lang="ts">
	import { page } from '$app/state';
</script>

<div class="error-page">
	<h1>{page.status}</h1>
	<p>{page.error?.message || 'Page not found'}</p>
	<a href="/">← Back to Home</a>
</div>

<style>
	.error-page {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 60vh;
		text-align: center;
		padding: 2rem;
	}

	h1 {
		font-size: 4rem;
		color: #333;
		margin-bottom: 0.5rem;
	}

	p {
		color: #666;
		margin-bottom: 2rem;
		font-size: 1.2rem;
	}

	a {
		color: #1a73e8;
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}
</style>
