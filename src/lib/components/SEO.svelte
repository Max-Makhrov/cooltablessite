<script lang="ts">
	interface Props {
		title?: string;
		description?: string;
		image?: string;
	}

	const props: Props = $props();

	const siteTitle = 'CoolTables';
	const fullTitle = $derived(
		props.title === siteTitle || !props.title ? siteTitle : `${props.title} | ${siteTitle}`
	);
	const description = $derived(props.description ?? '');
	const image = $derived(props.image ?? '/logo.png');
</script>

<svelte:head>
	<title>{fullTitle}</title>
	{#if description}
		<meta name="description" content={description} />
	{/if}
	<meta property="og:title" content={fullTitle} />
	{#if description}
		<meta property="og:description" content={description} />
	{/if}
	<meta property="og:image" content={image} />
	<meta property="og:type" content="website" />
</svelte:head>
