<script lang="ts">
	import Link from './Link.svelte';

	interface Props {
		mobile?: boolean;
		onNavigate?: () => void;
	}

	let { mobile = false, onNavigate }: Props = $props();

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/formulas', label: 'Formulas' },
		{ href: '/about', label: 'About' }
	];

	function handleClick() {
		onNavigate?.();
	}
</script>

<nav class="nav" class:mobile class:open={mobile}>
	{#each navLinks as link (link.href)}
		<Link href={link.href} class="nav-link" onclick={handleClick}>{link.label}</Link>
	{/each}
</nav>

<style>
	.nav {
		display: flex;
		gap: var(--spacing-lg);
	}

	.nav :global(.nav-link) {
		color: var(--color-text);
		text-decoration: none;
		font-weight: 500;
	}

	.nav :global(.nav-link:hover) {
		color: var(--color-primary);
	}

	@media (max-width: 768px) {
		.nav {
			position: fixed;
			top: 0;
			right: -100%;
			width: 250px;
			height: 100vh;
			background: var(--color-background);
			flex-direction: column;
			padding: 80px var(--spacing-xl) var(--spacing-xl);
			box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
			transition: right 0.3s ease;
			z-index: 100;
		}

		.nav.open {
			right: 0;
		}

		.nav :global(.nav-link) {
			font-size: var(--font-size-lg);
			padding: 0.75rem 0;
			border-bottom: 1px solid var(--color-border);
		}
	}
</style>
