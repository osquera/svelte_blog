<script>
	export let post;
	export let featured = false;
</script>

<article 
    class="bg-gray-100 dark:bg-black rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden transition-transform duration-200 hover:scale-[1.02]"
    class:md:col-span-2={featured}
>
	<div class="p-6">
		<div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
			<time datetime={post.meta.date}>
				{new Date(post.meta.date).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric'
				})}
			</time>
			{#if post.meta.readingTime}
				<span class="mx-2">•</span>
				<span>{post.meta.readingTime} min read</span>
			{/if}
		</div>
		
		<h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">
			<a href="/blog/{post.path}" class="hover:text-blue-600 dark:hover:text-blue-400">
				{post.meta.title}
			</a>
		</h3>
		
		{#if post.meta.excerpt}
			<p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
				{post.meta.excerpt}
			</p>
		{/if}
		
		{#if post.meta.tags}
			<div class="flex flex-wrap gap-2 mb-4">
				{#each post.meta.tags as tag}
					<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
						{tag}
					</span>
				{/each}
			</div>
		{/if}
		
		<a 
			href="/blog/{post.path}"
			class="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
		>
			Read more
			<svg class="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
				<path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
			</svg>
		</a>
	</div>
</article>