<script>
	import PostCard from '$lib/components/PostCard.svelte';
	
	export let data;
	
	$: ({ posts } = data);
	$: featuredPost = posts[0];
	$: recentPosts = posts.slice(1, 7);
</script>

<svelte:head>
	<title>blog</title>
	<meta name="description" content="Welcome to my personal blog" />
</svelte:head>
						
<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<!-- Hero Section -->
	<div class="text-center mb-12">
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			My blog
		</h1>
		<p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
			My name is Anton and this is a blog where I share things I learn and thoughts I find worth sharing.
		</p>
	</div>

	{#if posts.length > 0}
		<!-- Featured Post -->
		{#if featuredPost}
			<section class="mb-12">
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Featured Post</h2>
				<PostCard post={featuredPost} featured={true} />
			</section>
		{/if}

		<!-- Recent Posts -->
		{#if recentPosts.length > 0}
			<section class="mb-12">
				<div class="flex items-center justify-between mb-6">
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white">Recent Posts</h2>
					<a 
						href="/blog" 
						class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
					>
						View all posts →
					</a>
				</div>
				<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{#each recentPosts as post}
						<PostCard {post} />
					{/each}
				</div>
			</section>
		{/if}
	{:else}
		<div class="text-center py-12">
			<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">No posts yet</h2>
			<p class="text-gray-600 dark:text-gray-300">Check back soon for new content!</p>
		</div>
	{/if}

	<!-- About Section -->
	<section class="bg-gray-50 dark:bg-black rounded-lg p-8 mt-12">
		<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">About This Site</h2>
		<p class="text-gray-600 dark:text-gray-300 leading-relaxed">
			This is a personal blog built with SvelteKit and deployed on Cloudflare Pages.
		</p>
	</section>
</div>