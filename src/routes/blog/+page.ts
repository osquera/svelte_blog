import { fetchMarkdownPosts } from '$lib/utils/index.ts';

export async function load() {
	const posts = await fetchMarkdownPosts();
	
	return {
		posts
	};
}