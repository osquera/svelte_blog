interface MarkdownFile {
	metadata: {
		title: string;
		date: string;
		published?: boolean;
		[key: string]: any;
	};
	default: any;
}

export const fetchMarkdownPosts = async () => {
	const allPostFiles = import.meta.glob<MarkdownFile>('/src/lib/posts/*.md');
	const iterablePostFiles = Object.entries(allPostFiles);

	const allPosts = await Promise.all(
		iterablePostFiles.map(async ([path, resolver]) => {
			const { metadata } = await resolver();
			// Extract slug from filename: /src/lib/posts/my-post.md -> my-post
			const postPath = path.slice(15, -3);

			return {
				meta: metadata,
				path: postPath
			};
		})
	);

	// Sort posts by date (newest first)
	return allPosts
		.filter((post) => post.meta.published !== false)
		.sort((a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime());
};

export const createSlug = (title: string) => {
	return title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)+/g, '');
};

export const formatDate = (date: string | Date) => {
	return new Date(date).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
};

export const estimateReadingTime = (content: string) => {
	const wordsPerMinute = 200;
	const words = content.trim().split(/\s+/).length;
	const minutes = Math.ceil(words / wordsPerMinute);
	return minutes;
};