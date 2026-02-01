<script lang="ts">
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
		<a href="/" class="logo">
			<img src="/logo.png" alt="CoolTables" />
		</a>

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
		background: #fff;
		border-bottom: 1px solid #e5e5e5;
		padding: 0.75rem 1rem;
	}

	.header-content {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo img {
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
		background: #333;
		border-radius: 2px;
		transition: all 0.3s ease;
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
