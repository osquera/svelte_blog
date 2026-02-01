<script>
	import { onMount } from 'svelte';
	import Fuse from 'fuse.js';
	import PostCard from '$lib/components/PostCard.svelte';
	
	export let data;
	
	let searchTerm = '';
	let searchResults = [];
	let fuse;
	
	$: ({ posts } = data);
	
	onMount(() => {
		// Initialize Fuse.js for fuzzy searching
		fuse = new Fuse(posts, {
			keys: [
				{ name: 'meta.title', weight: 2 },
				{ name: 'meta.excerpt', weight: 1.5 },
				{ name: 'meta.tags', weight: 1 },
				{ name: 'content', weight: 0.5 }
			],
			threshold: 0.4,
			includeScore: true
		});
	});
	
	$: {
		if (searchTerm.trim() && fuse) {
			const results = fuse.search(searchTerm);
			searchResults = results.map(result => result.item);
		} else {
			searchResults = posts;
		}
	}
</script>

<svelte:head>
	<title>Search - My Blog</title>
	<meta name="description" content="Search through all blog posts to find content on topics that interest you." />
</svelte:head>

<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<div class="mb-8">
		<h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">Search Posts</h1>
		<p class="text-gray-600 dark:text-gray-300 mb-6">
			Find posts by title, content, tags, or description
		</p>
		
		<!-- Search Input -->
		<div class="relative max-w-md">
			<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
				<svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
				</svg>
			</div>
			<input
				type="text"
				bind:value={searchTerm}
				placeholder="Search posts..."
				class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white dark:bg-black dark:border-slate-700 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 dark:text-white"
			/>
		</div>
	</div>

	<!-- Search Results -->
	<div class="mb-4">
		{#if searchTerm.trim()}
			<p class="text-gray-600 dark:text-gray-300">
				Found {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} for "{searchTerm}"
			</p>
		{:else}
			<p class="text-gray-600 dark:text-gray-300">
				Showing all {posts.length} {posts.length === 1 ? 'post' : 'posts'}
			</p>
		{/if}
	</div>

	{#if searchResults.length > 0}
		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each searchResults as post}
				<PostCard {post} />
			{/each}
		</div>
	{:else if searchTerm.trim()}
		<div class="text-center py-12">
			<h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">No results found</h2>
			<p class="text-gray-600 dark:text-gray-300">
				Try adjusting your search terms or browse all posts instead.
			</p>
		</div>
	{/if}
</div>