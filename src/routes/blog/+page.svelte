<script>
	import PostCard from '$lib/components/PostCard.svelte';
	
	export let data;
	
	$: ({ posts } = data);
</script>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">All Posts</h1>
		<p class="text-gray-600 dark:text-gray-300">
			{posts.length} {posts.length === 1 ? 'post' : 'posts'} published
		</p>
	</div>

	{#if posts.length > 0}
		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each posts as post}
				<PostCard {post} />
			{/each}
		</div>
	{:else}
		<div class="text-center py-12">
			<h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No posts found</h2>
			<p class="text-gray-600 dark:text-gray-300">Check back soon for new content!</p>
		</div>
	{/if}
</div>