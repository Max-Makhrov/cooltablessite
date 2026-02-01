<script lang="ts">
	const footerLinks = [
		{ href: '/terms', label: 'Terms' },
		{ href: '/addons/cooltables/privacy-policy', label: 'Privacy' },
		{ href: '/addons/cooltables/help', label: 'Support' }
	];

	const socialLinks = [
		{ href: 'https://x.com/max__makhrov', icon: '/social_twitter.png', label: 'Twitter' },
		{ href: 'https://www.linkedin.com/in/max-makhrov/', icon: '/social_linkedin.png', label: 'LinkedIn' },
		{ href: 'https://max-makhrov.medium.com/', icon: '/social_medium.png', label: 'Medium' }
	];
</script>

<footer class="footer">
	<div class="footer-content">
		<nav class="footer-links">
			{#each footerLinks as link (link.href)}
				<a href={link.href} class="footer-link">{link.label}</a>
			{/each}
		</nav>
		<div class="social-links">
			{#each socialLinks as social (social.href)}
				<a href={social.href} target="_blank" rel="noopener noreferrer" class="social-link">
					<img src={social.icon} alt={social.label} />
				</a>
			{/each}
		</div>
		<p class="copyright">© {new Date().getFullYear()} CoolTables. All rights reserved.</p>
	</div>
</footer>

<style>
	.footer {
		background: #f8f9fa;
		border-top: 1px solid #e5e5e5;
		padding: 1.5rem 1rem;
		margin-top: auto;
	}

	.footer-content {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}

	.footer-links {
		display: flex;
		gap: 1.5rem;
	}

	.footer-link {
		color: #666;
		text-decoration: none;
		font-size: 0.875rem;
	}

	.footer-link:hover {
		color: #1a73e8;
	}

	.social-links {
		display: flex;
		gap: 1rem;
	}

	.social-link img {
		width: 24px;
		height: 24px;
		opacity: 0.7;
		transition: opacity 0.2s;
	}

	.social-link:hover img {
		opacity: 1;
	}

	.copyright {
		color: #999;
		font-size: 0.75rem;
		margin: 0;
	}

	@media (max-width: 480px) {
		.footer-links {
			flex-wrap: wrap;
			justify-content: center;
			gap: 1rem;
		}
	}
</style>
