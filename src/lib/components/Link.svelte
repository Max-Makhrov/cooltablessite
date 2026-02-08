<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	type Route = Parameters<typeof resolve>[0];

	interface Props extends HTMLAnchorAttributes {
		href: Route | (string & {});
		children: Snippet;
	}

	let { href, children, ...rest }: Props = $props();

	function isRoute(url: string): url is Route {
		return url.startsWith('/') && !url.startsWith('//');
	}

	const external = $derived(!isRoute(href));
	const resolvedHref = $derived(isRoute(href) ? resolve(href) : href);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- resolve() is used via resolvedHref -->
<a
	href={resolvedHref}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	{...rest}
>
	{@render children()}
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
