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
		{#each images as _, i}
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
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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
		background: rgba(255, 255, 255, 0.9);
		border: none;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		cursor: pointer;
		font-size: 18px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
	}

	.nav-btn:hover {
		background: white;
	}

	.prev {
		left: -20px;
	}

	.next {
		right: -20px;
	}

	.dots {
		display: flex;
		justify-content: center;
		gap: 8px;
		margin-top: var(--spacing-md);
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		border: none;
		background: var(--color-border);
		cursor: pointer;
	}

	.dot.active {
		background: var(--color-primary);
	}

	@media (max-width: 640px) {
		.prev {
			left: 8px;
		}
		.next {
			right: 8px;
		}
	}
</style>
