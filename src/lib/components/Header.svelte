<script>
	import { page } from '$app/stores';
	
	const navigation = [
		{ name: 'Home', href: '/' },
		{ name: 'Blog', href: '/blog' },
		{ name: 'Search', href: '/search' },
		{ name: 'RSS', href: '/rss.xml' }
	];
</script>

<header class="bg-white dark:bg-black shadow-sm border-b border-gray-200 dark:border-slate-700">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex justify-between items-center py-4">
			<div class="flex items-center">
				<a href="/" class="text-2xl font-bold text-gray-900 dark:text-white">
					home
				</a>
			</div>
			<nav class="flex space-x-8">
				{#each navigation as item}
					<a
						href={item.href}
						class="text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-200"
						class:text-blue-600={$page.url.pathname === item.href}
						class:dark:text-blue-400={$page.url.pathname === item.href}
					>
						{item.name}
					</a>
				{/each}
			</nav>
		</div>
	</div>
</header>