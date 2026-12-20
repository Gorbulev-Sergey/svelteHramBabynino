import type { IPost } from '#lib/models/Post.ts';
import type { ITag } from '#lib/models/Tag.ts';
import { db } from '#lib/settings/firebase.ts';
import { STORE } from '#lib/settings/store.svelte.ts';
import { query } from '$app/server';
import { get, ref } from 'firebase/database';
import * as v from 'valibot';

export const getTags = query(async () => {
	return (await (await get(ref(db, '/tags'))).val()) as ITag[];
});

export const getPosts = query(async () => {
	return (await (await get(ref(db, '/posts'))).val()) as Record<string, IPost>;
});

export const getTagPosts = query(async () => {
	let tags = (await (await get(ref(db, '/tags'))).val()) as ITag[];
	let posts = (await (await get(ref(db, '/posts'))).val()) as Record<string, IPost>;

	let tagPosts: Record<string, { all: number; current: number }> = {};
	tags.map((tag) => {
		tagPosts[tag.name] = {
			all: Math.ceil(
				Object.values(posts).filter((p) => p.tags.some((t) => t.name === tag.name)).length /
					STORE.posts?.pinned.step
			),
			current: 1
		};
	});

	return {
		tags,
		posts,
		tagPosts
	};
});

export const getPostsByTag = query(
	v.object({
		tag: v.string(),
		published: v.nullable(v.boolean())
	}),
	async ({ tag, published }) => {
		let tags = (await (await get(ref(db, '/tags'))).val()) as ITag[];
		let posts = (await (await get(ref(db, '/posts'))).val()) as { [key: string]: IPost };

		let pinnedPosts = Object.entries(posts).filter(
			(p) =>
				p[1].published === published &&
				p[1].pinned === true &&
				p[1].tags.some((t) => t.name === tag)
		) as unknown as { [key: string]: IPost };
		let notPinnedPosts = Object.entries(posts).filter(
			(p) =>
				p[1].published === published &&
				p[1].pinned === false &&
				p[1].tags.some((t) => t.name === tag)
		) as unknown as { [key: string]: IPost };

		let addsPinned: Record<string, { all: number; current: number }> = {};
		tags.forEach((tag) => {
			addsPinned[tag.name] = {
				all: Math.ceil(
					Object.values(pinnedPosts).filter((p) => p.tags?.some((t) => t.name === tag.name))
						.length / STORE.posts.pinned.step
				),
				current: 1
			};
		});

		let addsNotPinned: Record<string, { all: number; current: number }> = {};
		tags.forEach((tag) => {
			addsNotPinned[tag.name] = {
				all: Math.ceil(
					Object.values(notPinnedPosts).filter((p) => p.tags?.some((t) => t.name === tag.name))
						.length / STORE.posts.notPinned.step
				),
				current: 1
			};
		});

		return {
			tags,
			posts: {
				pinned: pinnedPosts,
				notPinned: notPinnedPosts
			},
			adds: {
				pinned: addsPinned,
				notPinned: addsNotPinned
			}
		};
	}
);
