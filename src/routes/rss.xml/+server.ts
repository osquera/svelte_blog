import { fetchMarkdownPosts } from '$lib/utils/index';

export async function GET() {
    const posts = await fetchMarkdownPosts();
    const siteUrl = 'https://osquera.com';
    const siteName = 'osquera';
    const siteDescription = 'Personal blog about tech and life';
    const lastBuildDate = posts[0]?.meta.date 
        ? new Date(posts[0].meta.date).toUTCString() 
        : new Date().toUTCString();

    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
    <title>${siteName}</title>
    <description>${siteDescription}</description>
    <link>${siteUrl}</link>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <pubDate>${lastBuildDate}</pubDate>
    ${posts
        .map(
            (post) => `
    <item>
        <title><![CDATA[${post.meta.title}]]></title>
        <description><![CDATA[${post.meta.excerpt || post.meta.title}]]></description>
        <link>${siteUrl}/blog/${post.path}</link>
        <guid isPermaLink="true">${siteUrl}/blog/${post.path}</guid>
        <pubDate>${new Date(post.meta.date).toUTCString()}</pubDate>
    </item>`
        )
        .join('')}
</channel>
</rss>`.trim();

    return new Response(rss, {
        headers: {
            'Content-Type': 'application/rss+xml',
            // Cache for 1 hour
            'Cache-Control': 'max-age=0, s-maxage=3600'
        }
    });
}