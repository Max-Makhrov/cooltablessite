<script lang="ts">
	import Link from './Link.svelte';

	const footerLinks = [
		{ href: '/terms', label: 'Terms' },
		{ href: '/addons/cooltables/privacy-policy', label: 'Privacy' },
		{ href: '/addons/cooltables/help', label: 'Support' }
	] as const;

	const socialLinks = [
		{ href: 'https://x.com/max__makhrov', icon: '/social_twitter.png', label: 'Twitter' },
		{
			href: 'https://www.linkedin.com/in/max-makhrov/',
			icon: '/social_linkedin.png',
			label: 'LinkedIn'
		},
		{ href: 'https://max-makhrov.medium.com/', icon: '/social_medium.png', label: 'Medium' }
	] as const;
</script>

<footer class="footer">
	<div class="footer-content">
		<nav class="footer-links">
			{#each footerLinks as link (link.href)}
				<Link href={link.href} class="footer-link">{link.label}</Link>
			{/each}
		</nav>
		<div class="social-links">
			{#each socialLinks as social (social.href)}
				<Link href={social.href} class="social-link">
					<img src={social.icon} alt={social.label} />
				</Link>
			{/each}
		</div>
		<p class="copyright">© {new Date().getFullYear()} CoolTables. All rights reserved.</p>
	</div>
</footer>

<style>
	.footer {
		background: var(--color-background-alt);
		border-top: 1px solid var(--color-border);
		padding: var(--spacing-lg) var(--spacing-md);
		margin-top: auto;
	}

	.footer-content {
		max-width: var(--max-width);
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--spacing-md);
	}

	.footer-links {
		display: flex;
		gap: var(--spacing-lg);
	}

	.footer-links :global(.footer-link) {
		color: var(--color-text-secondary);
		text-decoration: none;
		font-size: var(--font-size-sm);
	}

	.footer-links :global(.footer-link:hover) {
		color: var(--color-primary);
	}

	.social-links {
		display: flex;
		gap: var(--spacing-md);
	}

	.social-links :global(.social-link img) {
		width: 24px;
		height: 24px;
		opacity: 0.7;
		transition: opacity var(--transition-normal);
	}

	.social-links :global(.social-link:hover img) {
		opacity: 1;
	}

	.copyright {
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		margin: 0;
	}

	@media (max-width: 480px) {
		.footer-links {
			flex-wrap: wrap;
			justify-content: center;
			gap: var(--spacing-md);
		}
	}
</style>
