<script lang="ts">
	import Link from '$lib/components/Link.svelte';
	import SEO from '$lib/components/SEO.svelte';
</script>

<SEO
	title="Privacy Policy - CoolTables Add-on"
	description="Privacy policy for CoolTables Google Sheets add-on"
/>

<div class="privacy-policy">
	<h1>CoolTables Privacy Policy</h1>
	<p class="last-updated">Last updated: February 2026</p>

	<section class="summary">
		<h2>At a Glance</h2>
		<ul>
			<li>We only access the data necessary to provide CoolTables features</li>
			<li>Your spreadsheet data stays in your Google account</li>
			<li>Task history is stored securely in Firestore linked to your account</li>
			<li>We never sell or share your data with third parties for advertising</li>
			<li>You have full control to revoke access at any time</li>
		</ul>
	</section>

	<section>
		<h2>What We Access</h2>
		<p>
			CoolTables requires certain permissions to function. Here's what each permission is used for:
		</p>

		<div class="permission-item">
			<h3>Google Sheets Access</h3>
			<p><em>"See, edit, create, and delete all your Google Sheets spreadsheets"</em></p>
			<p>
				Required to read your spreadsheet data for loading to BigQuery and to capture cell ranges
				for the Range-to-Image feature.
			</p>
		</div>

		<div class="permission-item">
			<h3>Google Drive Access</h3>
			<p>
				<em
					>"See, edit, create, and delete only the specific Google Drive files you use with this
					app"</em
				>
			</p>
			<p>Used to save generated images from the Range-to-Image feature to your Drive.</p>
		</div>

		<div class="permission-item">
			<h3>BigQuery Access</h3>
			<p><em>"View and manage your data in Google BigQuery"</em></p>
			<p>
				Required to load data from your Sheets into your BigQuery datasets. We only interact with
				BigQuery projects and datasets you explicitly specify.
			</p>
		</div>

		<div class="permission-item">
			<h3>Email Address</h3>
			<p><em>"See your primary Google Account email address"</em></p>
			<p>Used to identify your account for task history storage and support purposes.</p>
		</div>

		<div class="permission-item">
			<h3>External Service Connection</h3>
			<p><em>"Connect to an external service"</em></p>
			<p>
				CoolTables uses Firebase/Firestore to securely store your task history settings, allowing
				you to save and repeat data loading configurations.
			</p>
		</div>

		<div class="permission-item">
			<h3>Sidebar Display</h3>
			<p><em>"Display and run third-party web content in prompts and sidebars"</em></p>
			<p>Required to show the CoolTables user interface within Google Sheets.</p>
		</div>
	</section>

	<section>
		<h2>How We Use Your Data</h2>
		<ul>
			<li>
				<strong>Spreadsheet Data:</strong> Processed only to execute your requested operations (BigQuery
				loading, image capture). We do not store or transmit your spreadsheet contents to our servers.
			</li>
			<li>
				<strong>Task History:</strong> Your saved task configurations are stored in Firestore, linked
				to your Google account. This enables you to repeat previous data loading tasks.
			</li>
			<li>
				<strong>Email Address:</strong> Used solely to associate your task history with your account.
			</li>
		</ul>
	</section>

	<section>
		<h2>Where Data Is Stored</h2>
		<ul>
			<li>
				<strong>Spreadsheet data:</strong> Remains in your Google Sheets and BigQuery (your Google account)
			</li>
			<li><strong>Generated images:</strong> Saved to your Google Drive</li>
			<li>
				<strong>Task history:</strong> Stored in Google Cloud Firestore (secured by Google Cloud infrastructure)
			</li>
		</ul>
	</section>

	<section>
		<h2>What We Don't Do</h2>
		<ul>
			<li>We never sell your data</li>
			<li>We never use your data for advertising or ad targeting</li>
			<li>We never share your spreadsheet contents with third parties</li>
			<li>We never access spreadsheets you haven't opened with the add-on</li>
		</ul>
	</section>

	<section>
		<h2>Your Control</h2>
		<p>You are in full control of your data:</p>
		<ul>
			<li>
				<strong>Delete task history:</strong> Contact us to request deletion of your stored task configurations
			</li>
			<li>
				<strong>Revoke access:</strong> Remove CoolTables permissions anytime at
				<a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener"
					>Google Account Permissions</a
				>
			</li>
			<li><strong>Uninstall:</strong> Remove the add-on from Google Sheets Extensions menu</li>
		</ul>
	</section>

	<section>
		<h2>Data Security</h2>
		<p>
			CoolTables uses Google Cloud infrastructure (Firestore) for data storage, which provides
			enterprise-grade security including encryption at rest and in transit.
		</p>
	</section>

	<section>
		<h2>Changes to This Policy</h2>
		<p>
			We may update this privacy policy from time to time. Significant changes will be noted with an
			updated "Last updated" date at the top of this page.
		</p>
	</section>

	<section>
		<h2>Contact</h2>
		<p>
			For privacy questions or data deletion requests, please use our <Link
				href="/addons/cooltables/help">support form</Link
			>.
		</p>
	</section>
</div>

<style>
	.privacy-policy {
		max-width: 800px;
		margin: 0 auto;
		padding: var(--spacing-lg);
		line-height: 1.7;
	}

	h1 {
		color: var(--color-text);
		margin-bottom: var(--spacing-xs);
	}

	.last-updated {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		margin-bottom: var(--spacing-xl);
	}

	h2 {
		color: var(--color-secondary);
		margin-top: var(--spacing-xl);
		margin-bottom: var(--spacing-md);
		border-bottom: 2px solid var(--color-border);
		padding-bottom: var(--spacing-xs);
	}

	h3 {
		color: var(--color-text);
		margin-bottom: var(--spacing-xs);
	}

	.summary {
		background: var(--color-surface);
		padding: var(--spacing-lg);
		border-radius: calc(var(--border-radius) * 2);
		border-left: 4px solid var(--color-accent);
	}

	.summary h2 {
		margin-top: 0;
		border-bottom: none;
	}

	.summary ul {
		margin: 0;
	}

	.permission-item {
		background: var(--color-surface);
		padding: var(--spacing-md);
		margin-bottom: var(--spacing-md);
		border-radius: calc(var(--border-radius) * 1.5);
	}

	.permission-item h3 {
		margin-top: 0;
	}

	.permission-item em {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.permission-item p:last-child {
		margin-bottom: 0;
	}

	ul {
		padding-left: var(--spacing-lg);
	}

	li {
		margin-bottom: var(--spacing-sm);
	}

	.privacy-policy :global(a) {
		color: var(--color-primary);
	}

	.privacy-policy :global(a:hover) {
		text-decoration: underline;
	}

	section {
		margin-bottom: var(--spacing-lg);
	}
</style>
