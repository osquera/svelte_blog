// src/routes/sitemap.xml/+server.ts
import { fetchMarkdownPosts } from '$lib/utils';

const site = 'https://osquera.com';

export async function GET() {
    const posts = await fetchMarkdownPosts();
    
    // Find the date of the most recent post to use for the Home/Blog pages
    // (Assuming posts are already sorted by date in fetchMarkdownPosts)
    const mostRecentDate = posts[0]?.meta.date 
        ? new Date(posts[0].meta.date).toISOString() 
        : new Date().toISOString();

    const sitemap = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${site}</loc>
        <lastmod>${mostRecentDate}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>${site}/blog</loc>
        <lastmod>${mostRecentDate}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
    
    ${posts
        .map(
            (post) => `
    <url>
        <loc>${site}/blog/${post.path}</loc>
        <lastmod>${new Date(post.meta.date).toISOString()}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
    </url>`
        )
        .join('')}
</urlset>`.trim();

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
            // Cache for 1 hour on Cloudflare edge, but don't cache in the browser
            'Cache-Control': 'public, max-age=0, s-maxage=3600'
        }
    });
}