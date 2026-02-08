<script lang="ts">
	interface Props {
		images: { src: string; alt: string }[];
	}

	let { images }: Props = $props();
	let currentIndex = $state(0);

	function next() {
		currentIndex = (currentIndex + 1) % images.length;
	}

	function prev() {
		currentIndex = (currentIndex - 1 + images.length) % images.length;
	}
</script>

<div class="carousel">
	<button class="nav-btn prev" onclick={prev} aria-label="Previous image">&lt;</button>
	<div class="image-container">
		<img src={images[currentIndex].src} alt={images[currentIndex].alt} />
	</div>
	<button class="nav-btn next" onclick={next} aria-label="Next image">&gt;</button>
	<div class="dots">
		<!-- eslint-disable-next-line @typescript-eslint/no-unused-vars -->
		{#each images as _, i (i)}
			<button
				class="dot"
				class:active={i === currentIndex}
				onclick={() => (currentIndex = i)}
				aria-label="Go to image {i + 1}"
			></button>
		{/each}
	</div>
</div>

<style>
	.carousel {
		position: relative;
		max-width: 600px;
		margin: 0 auto;
	}

	.image-container {
		overflow: hidden;
		border-radius: var(--border-radius);
		box-shadow: var(--shadow-md);
	}

	.image-container img {
		width: 100%;
		height: auto;
		display: block;
	}

	.nav-btn {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		background: var(--color-overlay);
		border: none;
		width: var(--spacing-xl);
		height: var(--spacing-xl);
		border-radius: 50%;
		cursor: pointer;
		font-size: var(--font-size-lg);
		box-shadow: var(--shadow-sm);
		transition: background var(--transition-fast);
	}

	.nav-btn:hover {
		background: var(--color-background);
	}

	.prev {
		left: calc(-1 * var(--spacing-lg));
	}

	.next {
		right: calc(-1 * var(--spacing-lg));
	}

	.dots {
		display: flex;
		justify-content: center;
		gap: var(--spacing-sm);
		margin-top: var(--spacing-md);
	}

	.dot {
		width: var(--spacing-sm);
		height: var(--spacing-sm);
		border-radius: 50%;
		border: none;
		background: var(--color-border);
		cursor: pointer;
		transition: background var(--transition-fast);
	}

	.dot.active {
		background: var(--color-accent);
	}

	@media (max-width: 640px) {
		.prev {
			left: var(--spacing-sm);
		}
		.next {
			right: var(--spacing-sm);
		}
	}
</style>
