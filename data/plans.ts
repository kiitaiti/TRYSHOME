/**
 * フルリフォーム パッケージプラン（参考資料 p.22〜26 の写真・仕様をもとに作成）
 * 写真はすべて完成イメージ（参考資料より）。家具・小物はイメージで、仕様・仕上げは物件により異なる場合があります。
 */
import type { ImageMetadata } from 'astro';
import cMain from '@/assets/plans/california-main.jpg';
import cKitchen from '@/assets/plans/california-kitchen.jpg';
import cEntrance from '@/assets/plans/california-entrance.jpg';
import cCeiling from '@/assets/plans/california-ceiling.jpg';
import cBedroom from '@/assets/plans/california-bedroom.jpg';
import cCloset from '@/assets/plans/california-closet.jpg';
import cToilet from '@/assets/plans/california-toilet.jpg';
import cMaterial from '@/assets/plans/california-material.jpg';
import vMain from '@/assets/plans/vintage-main.jpg';
import vKitchen from '@/assets/plans/vintage-kitchen.jpg';
import vEntrance from '@/assets/plans/vintage-entrance.jpg';
import vCeiling from '@/assets/plans/vintage-ceiling.jpg';
import vBedroom from '@/assets/plans/vintage-bedroom.jpg';
import vCloset from '@/assets/plans/vintage-closet.jpg';
import vToilet from '@/assets/plans/vintage-toilet.jpg';
import vMaterial from '@/assets/plans/vintage-material.jpg';
import hMain from '@/assets/plans/hawaiian-main.jpg';
import hKitchen from '@/assets/plans/hawaiian-kitchen.jpg';
import hEntrance from '@/assets/plans/hawaiian-entrance.jpg';
import hCeiling from '@/assets/plans/hawaiian-ceiling.jpg';
import hBedroom from '@/assets/plans/hawaiian-bedroom.jpg';
import hCloset from '@/assets/plans/hawaiian-closet.jpg';
import hToilet from '@/assets/plans/hawaiian-toilet.jpg';
import hMaterial from '@/assets/plans/hawaiian-material.jpg';

export interface PlanRoom {
  label: string;
  photo: ImageMetadata;
}
export interface Plan {
  slug: string;
  en: string;
  name: string;
  /** テーマカラー（資料の配色に合わせる） */
  color: string;
  catch: string;
  text: string;
  main: ImageMetadata;
  rooms: PlanRoom[];
  material: ImageMetadata;
  /** 仕様のポイント */
  specs: { label: string; text: string }[];
}

/** パッケージ共通の価格（まるっと込み） */
export const PLAN_PRICE = 10000000;
export const PLAN_PRICE_LABEL = '1,000万円';
export const PLAN_PRICE_NOTE = '税込・まるっと込み';

/** 3プラン共通で含まれる内容 */
export const planIncludes = [
  '設計・プランニング',
  '解体・処分',
  '天井・壁・床の下地と内装仕上げ',
  '断熱（ネオマフォーム）・床の遮音（L-45相当）',
  'キッチン・浴室・洗面化粧台・トイレの設備',
  '照明（ダウンライト・間接照明など）',
];

export const planNotes = [
  '写真はすべて完成イメージです。',
  '家具・小物はイメージで、プランには含まれません。',
  '仕様・仕上げは物件により異なる場合があります。',
];

const commonSpecs = (ceiling: string, accent: string, light: string) => [
  { label: '天井', text: `木下地＋木目調クロス仕上げで${ceiling}` },
  { label: '壁', text: `木下地＋ネオマフォームで断熱性能を確保し、アクセントに${accent}を採用` },
  { label: '床', text: '遮音マット＋捨張合板＋フロアタイル（置き床仕様）で、快適な歩行感と遮音性能を確保' },
  { label: '照明', text: light },
  { label: '断熱・遮音', text: 'L-45相当の遮音性能、ネオマフォームで断熱性・快適性を確保' },
];

export const plans: Plan[] = [
  {
    slug: 'california',
    en: 'CALIFORNIA STYLE',
    name: 'カリフォルニアスタイル',
    color: '#1f3864',
    catch: '光と木目があふれる、西海岸の明るい住まい',
    text: '温かみのある木目の天井と、白い木目調のアクセントウォール。淡いブルーを差し色に、開放的で明るい西海岸の雰囲気に仕上げます。',
    main: cMain,
    rooms: [
      { label: 'キッチン＆ダイニング', photo: cKitchen },
      { label: '玄関＆廊下', photo: cEntrance },
      { label: '天井（リビング）', photo: cCeiling },
      { label: '寝室', photo: cBedroom },
      { label: '収納（クローゼット）', photo: cCloset },
      { label: 'トイレ', photo: cToilet },
    ],
    material: cMaterial,
    specs: commonSpecs('温かみのある空間に', '白の木目調クロス', 'ダウンライトを全体に配置し、間接照明やペンダントで雰囲気を演出'),
  },
  {
    slug: 'vintage',
    en: 'VINTAGE STYLE',
    name: 'ヴィンテージスタイル',
    color: '#5a3a22',
    catch: 'レンガと濃い木目が落ち着く、大人のヴィンテージ空間',
    text: '深い色の木目天井に、レンガ調のアクセントウォール。ライティングレールの照明とダークグリーンの差し色で、カフェのような落ち着いた空間に。',
    main: vMain,
    rooms: [
      { label: 'キッチン＆ダイニング', photo: vKitchen },
      { label: '玄関＆廊下', photo: vEntrance },
      { label: '天井（リビング）', photo: vCeiling },
      { label: '寝室', photo: vBedroom },
      { label: '収納（クローゼット）', photo: vCloset },
      { label: 'トイレ', photo: vToilet },
    ],
    material: vMaterial,
    specs: commonSpecs('ヴィンテージ感のある空間に', 'レンガ調クロス', 'ダウンライトとライティングレールでヴィンテージ感を演出'),
  },
  {
    slug: 'hawaiian',
    en: 'HAWAIIAN STYLE',
    name: 'ハワイアンスタイル',
    color: '#2a8a8a',
    catch: 'やさしいブルーと明るい木目の、リゾートのような毎日',
    text: '明るい木目の天井と床に、淡いブルーのアクセントウォール。ペンダント照明と籐の家具が似合う、ゆったりとしたリゾート感のある住まいに。',
    main: hMain,
    rooms: [
      { label: 'キッチン＆ダイニング', photo: hKitchen },
      { label: '玄関＆廊下', photo: hEntrance },
      { label: '天井（リビング）', photo: hCeiling },
      { label: '寝室', photo: hBedroom },
      { label: '収納（クローゼット）', photo: hCloset },
      { label: 'トイレ', photo: hToilet },
    ],
    material: hMaterial,
    specs: commonSpecs('リゾート感のある空間に', '淡いブルーのクロス', 'ダウンライトを全体に配置し、間接照明やペンダントでリゾート感を演出'),
  },
];

export const findPlan = (slug: string) => plans.find((p) => p.slug === slug);
