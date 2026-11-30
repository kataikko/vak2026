<script lang="ts">
	import Header from '../../Header.svelte';
	import Player from '../../Player.svelte';
	import videos from '$lib/videos.json';
	import { dummy_door, check_day } from '$lib';

	let valid = $derived(check_day('2026-12-22'));

	const video = videos.find((entry) => entry.day === 22)!;
</script>

<svelte:head>
	<title>VAK - Türchen 22</title>
</svelte:head>

<div class="min-h-screen w-full overflow-x-hidden bg-primary">
	<Header calendar={false} />
	<main
		class="mx-auto flex min-h-[calc(100vh-5.5rem)] w-full max-w-[1440px] items-center justify-center p-4 sm:p-8 lg:p-12"
	>
		<div class="w-full max-w-[54rem]">
			{#if valid}
				<Player
					source={video.source}
					audio={video.audio}
					poster={video.poster}
					title={video.title}
					description={video.description}
					tags={video.tags}
					playlist={video.playlist}
				/>
			{:else}
				<Player
					source={dummy_door.source}
					audio={dummy_door.audio}
					poster={video.poster}
					title={video.title}
					description={video.description}
					tags={video.tags}
				/>
			{/if}
		</div>
	</main>
</div>
