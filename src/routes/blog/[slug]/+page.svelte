<script>
	import { formatDate } from '$lib/utils/index.ts';
	
	export let data;
	
	$: ({ content, meta, slug } = data);
</script>

<svelte:head>
	<title>{meta.title} - My Blog</title>
	<meta name="description" content={meta.excerpt || meta.title} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.excerpt || meta.title} />
	<meta property="og:type" content="article" />
	<meta property="article:published_time" content={meta.date} />
	{#if meta.tags}
		{#each meta.tags as tag}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
</svelte:head>

<article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
	<!-- Post Header -->
	<header class="mb-8">
		<div class="mb-4">
			<a 
				href="/blog" 
				class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
			>
				← Back to blog
			</a>
		</div>
		
		<h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
			{meta.title}
		</h1>
		
		<div class="flex items-center text-gray-500 dark:text-gray-400 mb-6">
			<time datetime={meta.date}>
				{formatDate(meta.date)}
			</time>
			{#if meta.readingTime}
				<span class="mx-2">•</span>
				<span>{meta.readingTime} min read</span>
			{/if}
		</div>
		
		{#if meta.tags}
			<div class="flex flex-wrap gap-2 mb-6">
				{#each meta.tags as tag}
					<span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
						{tag}
					</span>
				{/each}
			</div>
		{/if}
		
		{#if meta.excerpt}
			<p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
				{meta.excerpt}
			</p>
		{/if}
	</header>

	<!-- Post Content -->
	<div class="prose prose-lg dark:prose-invert max-w-none">
		<svelte:component this={content} />
	</div>

	<!-- Post Footer -->
	<footer class="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
		<div class="text-center">
			<a 
				href="/blog" 
				class="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
			>
				← Back to all posts
			</a>
		</div>
	</footer>
</article>