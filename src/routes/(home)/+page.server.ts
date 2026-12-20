import { getPostsByTag, getTagPosts } from '#lib/remoutes/firebase.remote.ts';
import { STORE } from '#lib/settings/store.svelte.ts';

export async function load({ url }) {
	let data = await getPostsByTag({
		tag: url.searchParams.get('tag') || 'главное',
		published: true
	});
	// STORE.posts.pinned.record = data.adds.pinned;
	// STORE.posts.notPinned.record = data.adds.notPinned;
	return data;
}
