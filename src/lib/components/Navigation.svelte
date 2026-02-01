<script lang="ts">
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
		<a href={link.href} class="nav-link" onclick={handleClick}>{link.label}</a>
	{/each}
</nav>

<style>
	.nav {
		display: flex;
		gap: 1.5rem;
	}

	.nav-link {
		color: #333;
		text-decoration: none;
		font-weight: 500;
	}

	.nav-link:hover {
		color: #1a73e8;
	}

	@media (max-width: 768px) {
		.nav {
			position: fixed;
			top: 0;
			right: -100%;
			width: 250px;
			height: 100vh;
			background: #fff;
			flex-direction: column;
			padding: 80px 2rem 2rem;
			box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
			transition: right 0.3s ease;
			z-index: 100;
		}

		.nav.open {
			right: 0;
		}

		.nav-link {
			font-size: 1.1rem;
			padding: 0.75rem 0;
			border-bottom: 1px solid #eee;
		}
	}
</style>
