import type { APIRoute } from 'astro';

/**
 * robots.txt（ビルド時に生成）
 * サイトマップのURLを astro.config.mjs の site（環境変数 SITE_URL）に合わせるため、
 * 固定ファイル（public/robots.txt）ではなくここで生成します。
 */
export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('/sitemap-index.xml', site).toString();
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
