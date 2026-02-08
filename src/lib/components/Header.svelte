<script lang="ts">
	import Link from './Link.svelte';
	import Navigation from './Navigation.svelte';

	let mobileMenuOpen = $state(false);

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<header class="header">
	<div class="header-content">
		<Link href="/" class="logo">
			<img src="/logo.png" alt="CoolTables" />
		</Link>

		<button
			class="hamburger"
			class:open={mobileMenuOpen}
			onclick={toggleMenu}
			aria-label="Toggle menu"
			aria-expanded={mobileMenuOpen}
		>
			<span></span>
			<span></span>
			<span></span>
		</button>

		<Navigation mobile={mobileMenuOpen} onNavigate={closeMenu} />
	</div>
</header>

<style>
	.header {
		background: var(--color-background);
		border-bottom: 1px solid var(--color-border);
		padding: var(--spacing-sm) var(--spacing-md);
	}

	.header-content {
		max-width: var(--max-width);
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.header-content :global(.logo img) {
		height: 40px;
		width: auto;
	}

	.hamburger {
		display: none;
		flex-direction: column;
		justify-content: space-around;
		width: 28px;
		height: 24px;
		background: transparent;
		border: none;
		cursor: pointer;
		padding: 0;
		z-index: 101;
	}

	.hamburger span {
		width: 100%;
		height: 3px;
		background: var(--color-text);
		border-radius: 2px;
		transition: all var(--transition-normal);
	}

	.hamburger.open span:nth-child(1) {
		transform: rotate(45deg) translate(6px, 6px);
	}

	.hamburger.open span:nth-child(2) {
		opacity: 0;
	}

	.hamburger.open span:nth-child(3) {
		transform: rotate(-45deg) translate(6px, -6px);
	}

	@media (max-width: 768px) {
		.hamburger {
			display: flex;
		}
	}
</style>
