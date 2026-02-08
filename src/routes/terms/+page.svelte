<script lang="ts">
	import { SEO } from '$lib/components';
	import { resolve } from '$app/paths';
</script>

<SEO title="Terms of Service" description="Terms of Service for CoolTables" />

<div class="terms">
	<h1>Terms of Service</h1>
	<p class="updated">Last updated: February 2025</p>

	<section>
		<h2>1. Acceptance of Terms</h2>
		<p>
			By installing or using CoolTables ("the Add-on"), you agree to be bound by these Terms of
			Service. If you do not agree to these terms, please do not use the Add-on.
		</p>
	</section>

	<section>
		<h2>2. Description of Service</h2>
		<p>
			CoolTables is a Google Sheets add-on that provides additional formatting and styling
			capabilities for your spreadsheets.
		</p>
	</section>

	<section>
		<h2>3. Use of the Add-on</h2>
		<p>
			You agree to use the Add-on only for lawful purposes and in accordance with these Terms. You
			agree not to:
		</p>
		<ul>
			<li>Use the Add-on in any way that violates applicable laws or regulations</li>
			<li>Attempt to reverse engineer, decompile, or disassemble the Add-on</li>
			<li>Use the Add-on to transmit any malicious code or interfere with Google services</li>
		</ul>
	</section>

	<section>
		<h2>4. Intellectual Property</h2>
		<p>
			The Add-on and its original content, features, and functionality are owned by CoolTables and
			are protected by international copyright, trademark, and other intellectual property laws.
		</p>
	</section>

	<section>
		<h2>5. Disclaimer of Warranties</h2>
		<p>
			The Add-on is provided "as is" without warranties of any kind, either express or implied. We
			do not warrant that the Add-on will be uninterrupted, error-free, or free of harmful
			components.
		</p>
	</section>

	<section>
		<h2>6. Limitation of Liability</h2>
		<p>
			In no event shall CoolTables be liable for any indirect, incidental, special, consequential,
			or punitive damages arising out of or related to your use of the Add-on.
		</p>
	</section>

	<section>
		<h2>7. Changes to Terms</h2>
		<p>
			We reserve the right to modify these Terms at any time. Continued use of the Add-on after
			changes constitutes acceptance of the new Terms.
		</p>
	</section>

	<section>
		<h2>8. Contact</h2>
		<p>
			For questions about these Terms, please visit our <a href={resolve('/addons/cooltables/help')}
				>support page</a
			>.
		</p>
	</section>
</div>

<style>
	.terms {
		max-width: 800px;
		margin: 0 auto;
		padding: var(--spacing-xl);
	}

	h1 {
		color: var(--color-text);
		margin-bottom: var(--spacing-sm);
	}

	.updated {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
		margin-bottom: var(--spacing-xl);
	}

	section {
		margin-bottom: var(--spacing-xl);
	}

	h2 {
		color: var(--color-text);
		font-size: var(--font-size-lg);
		margin-bottom: var(--spacing-md);
	}

	p {
		line-height: var(--line-height);
		color: var(--color-text-secondary);
	}

	ul {
		margin: var(--spacing-md) 0;
		padding-left: var(--spacing-lg);
	}

	li {
		line-height: var(--line-height);
		color: var(--color-text-secondary);
		margin-bottom: var(--spacing-sm);
	}

	a {
		color: var(--color-primary);
	}
</style>
