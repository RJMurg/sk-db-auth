<script lang="ts">
	import DemoLinks from './demo/DemoLinks.svelte';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { ModeWatcher } from 'mode-watcher';
	import {
		PUBLIC_ENABLE_ANALYTICS,
		PUBLIC_ANALYTICS_LINK,
		PUBLIC_ANALYTICS_ID
	} from '$app/env/public';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

	{#if PUBLIC_ENABLE_ANALYTICS}
		<script src={`${PUBLIC_ANALYTICS_LINK}?siteId=${PUBLIC_ANALYTICS_ID}`} defer>
		</script>
	{/if}
</svelte:head>

<ModeWatcher />

{@render children()}
<DemoLinks />
