<script lang="ts">
	import Column from '#lib/components/Column.svelte';
	import BreadCrumb from '#lib/components/BreadCrumb.svelte';
	import Post from '#lib/components/posts/Post.svelte';
	import { Tag, type ITag } from '#lib/models/Tag.ts';
	import Maket from '#lib/components/Maket.svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { getPosts, getTags } from '../../lib/remoutes/firebase.remote.js';

	let tags = $derived(getTags());
	let posts = $derived(getPosts());
	let selectedTag = $derived((await tags).find((t) => t.name === 'главное') || Tag());
	let pinnedPosts = $derived(
		[...Object.values(await posts)].filter(
			(p) => p.published && p.pinned && p.tags.some((t) => t.name === selectedTag.name)
		)
	);
	let filteredPosts = $derived(
		[...Object.values(await posts)].filter(
			(p) => p.published && !p.pinned && p.tags.some((t) => t.name === selectedTag.name)
		)
	);
	let routes = $derived([
		{ url: '/', title: 'Публикации' },
		{ url: '/', title: selectedTag.name }
	]);

	let { data } = $props();
</script>

<Maket {data}>
	{#snippet breadCrumb()}
		<BreadCrumb {routes} />
	{/snippet}
	{#snippet sub()}
		<div class="d-flex align-items-center justify-content-start gap-1 flex-wrap">
			{#each await tags as tag}
				<button
					class="badge btn btn-xs fw-medium border-0 {selectedTag.name === tag.name
						? 'bg-3 fw-bold'
						: 'light'} rounded-3 px-2 py-0"
					onclick={() => goto(`/?tag=${tag.name}`)}
				>
					#{tag.name}
				</button>
			{/each}
		</div>
	{/snippet}

	<Column gap="7">
		<div class="row row-cols-3 justify-content-center gx-4 gy-8">
			{#each data.posts?.pinned as post}
				<div class="col h-100">
					<Post {post} />
				</div>
			{/each}
		</div>

		<div class="d-flex flex-column align-items-center gap-8">
			<div class="row row-cols-4 justify-content-center gx-4 gy-8">
				{#each Object.values(data.posts.notPinned) as post}
					<div class="col h-100">
						<Post {post} />
					</div>
				{/each}
			</div>
			<!-- {#if STORE.posts.notPinned.record[selectedTag.name]?.current < STORE.posts.notPinned.record[selectedTag.name]?.all}
				<button
					class="btn btn-sm rounded-3 px-10"
					onclick={() => STORE.posts.notPinned.record[selectedTag.name].current++}
					>Загрузить ещё...</button
				>
			{/if} -->
		</div>
	</Column>
</Maket>
