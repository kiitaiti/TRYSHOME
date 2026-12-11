/**
 * リフォームメニューの価格目安（税込・標準的な工事費込み）。
 *
 * ※ 2026年時点の一般的な市場相場をもとにした「目安」です。TRYS HOMEの正式な価格表ではありません。
 *   公開前に実際の価格へ差し替えてください（docs/CHECKLIST.md 参照）。
 * ※ 根拠のない「定価」「〇%OFF」などの二重価格表示は、景品表示法上の問題になり得るため使っていません。
 */
import type { ImageMetadata } from 'astro';
import photoToilet from '@/assets/photos/photo-toilet.jpg';
import photoBath from '@/assets/photos/photo-bath.jpg';
import photoKitchen from '@/assets/photos/hero-kitchen.jpg';
import photoIh from '@/assets/photos/photo-ih.jpg';
import photoWashstand from '@/assets/photos/photo-washstand.jpg';
import photoFloor from '@/assets/photos/photo-floor.jpg';
import photoCarpet from '@/assets/photos/photo-carpet.jpg';
import photoGaiso from '@/assets/photos/photo-gaiso-after.jpg';
import photoRoof from '@/assets/photos/photo-roof.jpg';
import photoDaiku from '@/assets/photos/photo-daiku.jpg';
import photoAircon from '@/assets/photos/photo-aircon.jpg';
import photoDining from '@/assets/photos/hero-dining.jpg';
import photoLiving from '@/assets/photos/hero-living.jpg';

export interface PriceItem {
  id: string;
  /** reform.ts の slug */
  category: string;
  /** キャッチ（参考サイトの「お掃除ラクラクの〜」に相当） */
  catch: string;
  /** 工事名 */
  name: string;
  /** 工事内容の補足（1〜3行） */
  spec: string[];
  /** 目安価格（円・税込）。「〜」表記 */
  price: number;
  /** 価格の前につける条件（例：6畳） */
  unit?: string;
  /** 価格の後の注記（例：本体別） */
  priceNote?: string;
  photo?: ImageMetadata;
  /** トップページに出す人気メニュー */
  popular?: boolean;
}

export const priceItems: PriceItem[] = [
  // ---- フルリフォーム・中古住宅リノベーション ----
  {
    id: 'full-house',
    category: 'full-renovation',
    catch: '内装も水回りも、家じゅうまるごと新しく',
    name: '戸建てフルリフォーム',
    spec: ['延床30坪程度・内装と水回り設備の全面改修', '間取り・仕様により変動'],
    price: 8000000,
    photo: photoLiving,
    popular: true,
  },
  {
    id: 'full-skeleton',
    category: 'full-renovation',
    catch: '骨組みから見直す、スケルトンリフォーム',
    name: '戸建てスケルトンリフォーム',
    spec: ['延床30坪程度・内部を解体して下地・断熱から再生', '耐震補強・断熱改修を含む場合'],
    price: 15000000,
    photo: photoDaiku,
  },
  {
    id: 'full-mansion',
    category: 'full-renovation',
    catch: '中古マンションを自分好みの住まいに',
    name: 'マンション フルリフォーム',
    spec: ['専有面積70㎡程度・内装と水回りの全面改修', '管理規約により工事内容に制限あり'],
    price: 6000000,
    photo: photoDining,
    popular: true,
  },
  {
    id: 'ldk',
    category: 'full-renovation',
    catch: '和室とDKをつなげて広いLDKに',
    name: '間取り変更リノベーション',
    spec: ['間仕切り撤去・床・壁・天井の内装一新', '構造により補強が必要な場合あり'],
    price: 3000000,
    photo: photoLiving,
  },
  {
    id: 'water4',
    category: 'full-renovation',
    catch: 'キッチン・浴室・トイレ・洗面をまとめて',
    name: '水回り4点まるごとパック',
    spec: ['システムキッチン・ユニットバス・トイレ・洗面台', 'まとめて工事することで工期と費用を抑えられます'],
    price: 2000000,
    photo: photoKitchen,
    popular: true,
  },

  // ---- 防音工事 ----
  {
    id: 'uchimado',
    category: 'soundproof',
    catch: '窓からの騒音・冷気をまとめて対策',
    name: '内窓（二重窓）設置',
    spec: ['腰高窓1か所あたりの目安', '断熱・結露対策にも効果があります'],
    price: 80000,
  },
  {
    id: 'kabe-bouon',
    category: 'soundproof',
    catch: '隣の部屋への声・音漏れを抑える',
    name: '壁の遮音強化',
    spec: ['6畳の壁1面・遮音シート＋石膏ボード二重貼り', '内装仕上げ込み'],
    price: 200000,
  },
  {
    id: 'yuka-bouon',
    category: 'soundproof',
    catch: '子どもの足音・生活音の対策に',
    name: '床の防音',
    spec: ['6畳・防音下地＋床材の張り替え', 'マンションは管理規約の遮音等級に対応'],
    price: 300000,
  },
  {
    id: 'telework',
    category: 'soundproof',
    catch: 'Web会議も配信も、声を気にせず',
    name: 'テレワーク・書斎の防音',
    spec: ['4.5〜6畳・壁・天井・窓・ドアの防音', '求める性能により変動'],
    price: 600000,
  },
  {
    id: 'piano',
    category: 'soundproof',
    catch: 'ピアノ・楽器を気兼ねなく',
    name: '楽器用オーダー防音室',
    spec: ['6畳・ピアノ等の演奏を想定した本格防音', '楽器の種類・演奏時間帯により仕様を決定'],
    price: 2000000,
    popular: true,
  },

  // ---- 水回り ----
  {
    id: 'toilet',
    category: 'mizumawari',
    catch: 'お掃除ラクラク、節水トイレへ',
    name: 'トイレ交換',
    spec: ['便器・便座の交換', '既存便器の撤去・処分込み'],
    price: 150000,
    photo: photoToilet,
  },
  {
    id: 'toilet-interior',
    category: 'mizumawari',
    catch: '床も壁もまるごと新しく',
    name: 'トイレ交換＋内装張り替え',
    spec: ['便器交換', '床クッションフロア・壁クロスの張り替え'],
    price: 200000,
    photo: photoToilet,
  },
  {
    id: 'unitbath',
    category: 'mizumawari',
    catch: '冬も暖かい、まるごと新しいお風呂',
    name: 'ユニットバス交換',
    spec: ['戸建1坪（1616サイズ）の標準的な交換', '解体・処分・設備工事込み'],
    price: 800000,
    photo: photoBath,
    popular: true,
  },
  {
    id: 'zairai-bath',
    category: 'mizumawari',
    catch: 'タイルのお風呂からユニットバスへ',
    name: '在来浴室 → ユニットバス',
    spec: ['タイル張り浴室の解体', '土間・下地工事を含む'],
    price: 1000000,
    photo: photoBath,
  },
  {
    id: 'kitchen',
    category: 'mizumawari',
    catch: '毎日の家事がはかどるキッチンに',
    name: 'システムキッチン交換',
    spec: ['I型 間口2550mmの標準的な交換', '解体・処分・設備接続込み'],
    price: 700000,
    photo: photoKitchen,
  },
  {
    id: 'ih',
    category: 'mizumawari',
    catch: 'お手入れ簡単、火を使わない安心',
    name: 'IHクッキングヒーター交換',
    spec: ['ビルトインIHの入れ替え', 'ガスコンロからの交換は電気工事が別途必要な場合あり'],
    price: 120000,
    photo: photoIh,
  },
  {
    id: 'washstand',
    category: 'mizumawari',
    catch: '朝の支度がスムーズな洗面台に',
    name: '洗面化粧台交換',
    spec: ['間口750mmの標準的な交換', '既存洗面台の撤去・処分込み'],
    price: 150000,
    photo: photoWashstand,
  },

  // ---- 内装 ----
  {
    id: 'flooring',
    category: 'naiso',
    catch: 'きしみ・傷のない明るい床に',
    name: 'フローリング張り替え',
    spec: ['既存床の上に重ね張り', '下地の状態により張り替えになる場合あり'],
    unit: '6畳',
    price: 120000,
    photo: photoFloor,
  },
  {
    id: 'cloth',
    category: 'naiso',
    catch: 'お部屋の印象をがらりと一新',
    name: '壁・天井クロス張り替え',
    spec: ['量産クロスでの張り替え', '既存クロス剥がし・処分込み'],
    unit: '6畳',
    price: 50000,
    photo: photoDining,
  },
  {
    id: 'carpet',
    category: 'naiso',
    catch: 'へたった絨毯を新しく',
    name: 'カーペット取り替え',
    spec: ['既存カーペットの撤去・処分', 'タイルカーペット・ロールカーペット'],
    unit: '6畳',
    price: 70000,
    photo: photoCarpet,
  },
  {
    id: 'washitsu',
    category: 'naiso',
    catch: '使いやすい洋室に生まれ変わる',
    name: '和室 → 洋室',
    spec: ['畳からフローリング、襖からクロス・建具へ', '6畳の標準的な工事'],
    price: 500000,
  },

  // ---- 屋根・外壁 ----
  {
    id: 'gaiheki',
    category: 'gaiso',
    catch: '色あせた外壁を新築のような仕上がりに',
    name: '外壁塗装',
    spec: ['延床30坪程度の戸建', '足場・高圧洗浄・シーリング込み'],
    price: 900000,
    photo: photoGaiso,
    popular: true,
  },
  {
    id: 'yane-tosou',
    category: 'gaiso',
    catch: '雨漏りの前に、屋根のメンテナンス',
    name: '屋根塗装',
    spec: ['スレート屋根・延床30坪程度', '外壁塗装と同時なら足場代を節約できます'],
    price: 450000,
    photo: photoRoof,
  },
  {
    id: 'yane-cover',
    category: 'gaiso',
    catch: '今の屋根の上から新しい屋根を',
    name: '屋根カバー工法',
    spec: ['ガルバリウム鋼板での重ね葺き', '延床30坪程度・足場込み'],
    price: 1000000,
    photo: photoRoof,
  },
  {
    id: 'amadoi',
    category: 'gaiso',
    catch: '割れ・外れた雨樋の交換',
    name: '雨樋交換',
    spec: ['戸建1棟分の交換', '足場が必要な場合は別途'],
    price: 200000,
  },

  // ---- エクステリア ----
  {
    id: 'carport',
    category: 'exterior',
    catch: '雨の日の乗り降りもラクに',
    name: 'カーポート設置',
    spec: ['1台用・標準的なアルミカーポート', '基礎工事込み'],
    price: 250000,
  },
  {
    id: 'fence',
    category: 'exterior',
    catch: '目隠し・防犯にもなるフェンス',
    name: 'フェンス設置・交換',
    spec: ['アルミフェンス 10m程度', 'ブロック基礎の状態により変動'],
    price: 300000,
  },
  {
    id: 'approach',
    category: 'exterior',
    catch: '毎日通る玄関まわりをきれいに',
    name: '玄関アプローチ',
    spec: ['土間コンクリート・タイル・手すり設置など', '面積・素材により変動'],
    price: 200000,
  },

  // ---- 大工・造作 ----
  {
    id: 'zousaku',
    category: 'daiku',
    catch: 'ぴったり収まる造り付け収納',
    name: '造作収納',
    spec: ['壁面収納・カウンターなど', 'サイズ・仕様により変動'],
    price: 100000,
    photo: photoDaiku,
  },
  {
    id: 'madori',
    category: 'daiku',
    catch: '暮らしに合わせて間取りを変える',
    name: '間仕切り壁の新設・撤去',
    spec: ['壁1面の新設または撤去', '内装仕上げ込み（構造壁は不可の場合あり）'],
    price: 200000,
    photo: photoDaiku,
  },

  // ---- 住宅設備 ----
  {
    id: 'aircon',
    category: 'setsubi',
    catch: '新しいエアコンの取付',
    name: 'エアコン取付（標準工事）',
    spec: ['壁掛けエアコン1台の標準取付', '配管4mまで・既存エアコン撤去は別途'],
    price: 18000,
    priceNote: '本体別',
    photo: photoAircon,
  },
  {
    id: 'aircon-set',
    category: 'setsubi',
    catch: '本体と工事をまとめて',
    name: 'エアコン本体＋取付',
    spec: ['6畳用スタンダードモデル', '標準取付工事込み'],
    price: 80000,
    photo: photoAircon,
  },
];

export const priceByCategory = (slug: string) => priceItems.filter((p) => p.category === slug);
export const popularPrices = priceItems.filter((p) => p.popular);
export const yen = (n: number) => n.toLocaleString('ja-JP');
