<script lang="ts">
	let { title = 'Under Construction' } = $props();
</script>

<div class="under-construction">
	<h1>{title}</h1>
	<p>This page is coming soon.</p>
	<a href="/">← Back to Home</a>
</div>

<style>
	.under-construction {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 60vh;
		text-align: center;
		padding: 2rem;
	}

	h1 {
		font-size: 2rem;
		color: #333;
		margin-bottom: 1rem;
	}

	p {
		color: #666;
		margin-bottom: 2rem;
	}

	a {
		color: #1a73e8;
		text-decoration: none;
	}

	a:hover {
		text-decoration: underline;
	}
</style>
