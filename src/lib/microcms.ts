/**
 * microCMS クライアント（ビルド時にのみ実行されます）
 *
 * - MICROCMS_SERVICE_DOMAIN / MICROCMS_API_KEY が設定されている → microCMS から取得。取得に失敗した場合はビルドを失敗させます
 *   （架空データへ自動で切り替えて隠すことはしません）。
 * - 未設定 → ローカル確認用のサンプルデータ（src/data/sample-*.json）。画面に「サンプル」表示が出ます。
 *   Netlify の production コンテキストで未設定の場合は、ALLOW_SAMPLE_DATA=true が無い限りビルドを失敗させます。
 */
import sampleNews from '@/data/sample-news.json';
import sampleWorks from '@/data/sample-works.json';

export interface MicroCMSImage {
  url: string;
  width?: number;
  height?: number;
}

export interface NewsItem {
  id: string;
  title: string;
  thumbnail?: MicroCMSImage | null;
  category?: string[] | string | null;
  body: string;
  date?: string | null; // 公開日（任意フィールド）
  /** SEOタイトル（任意）。未入力時は title を使用 */
  seoTitle?: string | null;
  /** メタディスクリプション（任意）。未入力時は本文の冒頭を使用 */
  description?: string | null;
  /** URLスラッグ（任意）。現時点ではURLに使用しない（newsPath() 参照） */
  slug?: string | null;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  revisedAt?: string;
}

export interface WorkItem {
  id: string;
  title: string;
  mainImage: MicroCMSImage;
  category?: string[] | string | null;
  area?: string | null;
  buildingType?: string | null;
  workContent: string;
  period?: string | null;
  cost?: string | null;
  beforeImage?: MicroCMSImage | null;
  afterImage?: MicroCMSImage | null;
  gallery?: MicroCMSImage[] | null;
  body?: string | null;
  featured?: boolean | null;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ListResponse<T> {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
}

const domain = import.meta.env.MICROCMS_SERVICE_DOMAIN as string | undefined;
const apiKey = import.meta.env.MICROCMS_API_KEY as string | undefined;

export const cmsConfigured = Boolean(domain && apiKey);
export const usingSampleData = !cmsConfigured;

// 本番（Netlify production）で CMS 未設定なら、明示的な許可が無い限り止める
const isNetlifyProduction = process.env.NETLIFY === 'true' && process.env.CONTEXT === 'production';
if (!cmsConfigured && isNetlifyProduction && process.env.ALLOW_SAMPLE_DATA !== 'true') {
  throw new Error(
    '[microCMS] MICROCMS_SERVICE_DOMAIN / MICROCMS_API_KEY が未設定のため本番ビルドを中止しました。' +
      'Netlify の環境変数に設定するか、サンプルデータでの公開を許可する場合は ALLOW_SAMPLE_DATA=true を設定してください。',
  );
}

if (usingSampleData) {
  console.warn('[microCMS] 未設定のためサンプルデータでビルドします（画面に「サンプル」表示が出ます）。');
}

async function fetchAll<T>(endpoint: string, extraQuery: Record<string, string> = {}): Promise<T[]> {
  const items: T[] = [];
  const limit = 100;
  let offset = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const params = new URLSearchParams({ limit: String(limit), offset: String(offset), ...extraQuery });
    const url = `https://${domain}.microcms.io/api/v1/${endpoint}?${params.toString()}`;
    const res = await fetch(url, { headers: { 'X-MICROCMS-API-KEY': apiKey as string } });
    if (!res.ok) {
      throw new Error(`[microCMS] ${endpoint} の取得に失敗しました: HTTP ${res.status} ${res.statusText}`);
    }
    const json = (await res.json()) as ListResponse<T>;
    items.push(...json.contents);
    offset += limit;
    if (offset >= json.totalCount) break;
  }
  return items;
}

let newsCache: NewsItem[] | null = null;
let worksCache: WorkItem[] | null = null;

export async function getNews(): Promise<NewsItem[]> {
  if (newsCache) return newsCache;
  const list = cmsConfigured
    ? await fetchAll<NewsItem>('news', { orders: '-date,-publishedAt' })
    : (sampleNews as NewsItem[]);
  newsCache = [...list].sort((a, b) => newsDate(b).localeCompare(newsDate(a)));
  return newsCache;
}

export async function getWorks(): Promise<WorkItem[]> {
  if (worksCache) return worksCache;
  const list = cmsConfigured ? await fetchAll<WorkItem>('works', { orders: '-publishedAt' }) : (sampleWorks as WorkItem[]);
  worksCache = [...list].sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
  return worksCache;
}

export function newsDate(n: NewsItem): string {
  return n.date ?? n.publishedAt ?? n.createdAt ?? '';
}

export function toArray(v: string[] | string | null | undefined): string[] {
  if (!v) return [];
  return Array.isArray(v) ? v : [v];
}

export function formatDate(iso: string | undefined | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

/** microCMS（imgix）画像の最適化URL。ローカルのサンプル画像はそのまま返す */
export function imgUrl(img: MicroCMSImage, width: number, opts: { height?: number; fit?: 'crop' | 'max' } = {}): string {
  if (!/^https?:\/\//.test(img.url) || !img.url.includes('microcms-assets.io')) return img.url;
  const p = new URLSearchParams({ w: String(width), fm: 'webp', q: '80' });
  if (opts.height) {
    p.set('h', String(opts.height));
    p.set('fit', opts.fit ?? 'crop');
  }
  return `${img.url}?${p.toString()}`;
}

/* ------------------------------------------------------------------
 * お知らせ記事の SEO ヘルパー
 * ------------------------------------------------------------------ */

/** 改行・連続空白をまとめて前後の空白を除く。空なら空文字 */
function cleanText(v: string | null | undefined): string {
  return (v ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * お知らせ詳細ページのパス。
 * 既存記事のURL（/news/{コンテンツID}/）を維持するため、現時点では常に id を使います。
 *
 * 【将来 slug をURLに使う場合の想定】
 *   1. ここを `/news/${n.slug || n.id}/` に変更（slug 未入力の記事は従来どおり id）
 *   2. src/pages/news/[id].astro の getStaticPaths の params も同じ値にする
 *   3. 旧URL（/news/{id}/）→ 新URL への 301 リダイレクトを netlify.toml か public/_redirects に追加
 *   4. slug は microCMS 側で「半角英数字とハイフンのみ」「重複不可」の制約を設定しておく
 * リンク生成はすべてこの関数を経由しているため、変更箇所は上記に限られます。
 */
export function newsPath(n: Pick<NewsItem, 'id' | 'slug'>): string {
  return `/news/${n.id}/`;
}

/** <title> 用の記事タイトル。seoTitle が入力されていれば優先、未入力なら title */
export function newsSeoTitle(n: NewsItem): string {
  return cleanText(n.seoTitle) || cleanText(n.title);
}

/** meta description。description が入力されていれば優先、未入力なら本文冒頭（従来の動作）→ タイトル */
export function newsDescription(n: NewsItem): string {
  return cleanText(n.description) || excerpt(n.body, 110) || cleanText(n.title);
}

/** 記事の最終更新日時（構造化データの dateModified 用） */
export function newsModified(n: NewsItem): string {
  return n.revisedAt ?? n.updatedAt ?? newsDate(n);
}

/**
 * 本文HTMLの見出し・画像を SEO 上適切な形に整える（表示上の変更は最小限）
 * - ページの h1 は記事タイトルのみにするため、本文中の h1 は h2 に置き換える
 * - alt 属性の無い img には alt="" を付与（alt の入力がある画像はそのまま）
 */
export function normalizeBodyHtml(html: string | null | undefined): string {
  if (!html) return '';
  return html
    .replace(/<h1(\s[^>]*)?>/gi, (_m, attrs: string | undefined) => `<h2${attrs ?? ''}>`)
    .replace(/<\/h1>/gi, '</h2>')
    .replace(/<img\b(?![^>]*\balt\s*=)([^>]*)>/gi, '<img alt=""$1>');
}

/** 本文（リッチエディタHTML）の先頭からテキストを抜き出す（description 用） */
export function excerpt(html: string | null | undefined, len = 100): string {
  if (!html) return '';
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    // 文字実体参照を戻す（属性出力時に二重エスケープされるのを防ぐ）
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > len ? text.slice(0, len) + '…' : text;
}
