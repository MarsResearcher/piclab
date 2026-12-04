/**
 * Bundled HD stock catalog — shared by template builds and the local image library.
 * Images live in /public/template-assets (see CREDITS.md).
 * Regenerate files via: node scripts/fetch-template-assets.mjs
 */

export type StockCategory =
  | 'landscape'
  | 'architecture'
  | 'travel'
  | 'people'
  | 'still-life'
  | 'texture'
  | 'product';

export type StockItem = {
  id: string;
  file: string;
  /** Unsplash CDN photo id (photo-{id}). */
  photo: string;
  category: StockCategory;
  /** Display name in the local library. */
  name: string;
  credit: string;
};

export const STOCK_CATALOG: StockItem[] = [
  {
    id: 'hills',
    file: 'hills.jpg',
    photo: '1501785888041-af3ef285b470',
    category: 'landscape',
    name: '山野远峰',
    credit: 'Luca Bravo',
  },
  {
    id: 'alpine',
    file: 'alpine.jpg',
    photo: '1506905925346-21bda4d32df4',
    category: 'landscape',
    name: '云上海拔',
    credit: 'John Towner',
  },
  {
    id: 'forest',
    file: 'forest.jpg',
    photo: '1523712999610-f77fbcfc3843',
    category: 'landscape',
    name: '林间光柱',
    credit: 'Johannes Plenio',
  },
  {
    id: 'ocean',
    file: 'ocean.jpg',
    photo: '1505142468610-359e7d316be0',
    category: 'landscape',
    name: '航拍浪线',
    credit: 'Ishan @seefromthesky',
  },
  {
    id: 'desert',
    file: 'desert.jpg',
    photo: '1682687220742-aba13b6e50ba',
    category: 'landscape',
    name: '脊线剪影',
    credit: 'NEOM',
  },
  {
    id: 'mist',
    file: 'mist.jpg',
    photo: '1494500764479-0c8f2919a3d8',
    category: 'landscape',
    name: '湖树暮色',
    credit: 'Ken Cheung',
  },
  {
    id: 'snow',
    file: 'snow.jpg',
    photo: '1458668383970-8ddd3927deed',
    category: 'landscape',
    name: '云海尖峰',
    credit: 'Karolis',
  },
  {
    id: 'city',
    file: 'city.jpg',
    photo: '1519501025264-65ba15a82390',
    category: 'architecture',
    name: '都市夜景',
    credit: 'Pedro Lastra',
  },
  {
    id: 'architecture',
    file: 'architecture.jpg',
    photo: '1487958449943-2429e8be8625',
    category: 'architecture',
    name: '现代建筑',
    credit: 'Lance Anderson',
  },
  {
    id: 'concrete',
    file: 'concrete.jpg',
    photo: '1497366216548-37526070297c',
    category: 'architecture',
    name: '混凝土空间',
    credit: 'Nastuh Abootalebi',
  },
  {
    id: 'street',
    file: 'street.jpg',
    photo: '1477959858617-67f85cf4f1df',
    category: 'architecture',
    name: '城市街景',
    credit: 'Pedro Lastra',
  },
  {
    id: 'bridge',
    file: 'bridge.jpg',
    photo: '1476514525535-07fb3b4ae5f1',
    category: 'travel',
    name: '湖面倒影',
    credit: 'Luca Bravo',
  },
  {
    id: 'neon',
    file: 'neon.jpg',
    photo: '1540959733332-eab4deabeeaf',
    category: 'travel',
    name: '霓虹街巷',
    credit: 'Jezael Melgoza',
  },
  {
    id: 'portrait',
    file: 'portrait.jpg',
    photo: '1534528741775-53994a69daeb',
    category: 'people',
    name: '人像光影',
    credit: 'Ayo Ogunseinde',
  },
  {
    id: 'still',
    file: 'still.jpg',
    photo: '1495474472287-4d71bcdd2085',
    category: 'still-life',
    name: '咖啡静物',
    credit: 'Nadya Spetnitskaya',
  },
  {
    id: 'food',
    file: 'food.jpg',
    photo: '1546069901-ba9599a7e63c',
    category: 'still-life',
    name: '餐桌色彩',
    credit: 'Anna Pelzer',
  },
  {
    id: 'market',
    file: 'market.jpg',
    photo: '1488459716781-31db52582fe9',
    category: 'still-life',
    name: '市集蔬果',
    credit: 'Christine Siracusa',
  },
  {
    id: 'flowers',
    file: 'flowers.jpg',
    photo: '1490750967868-88aa4486c946',
    category: 'still-life',
    name: '花卉特写',
    credit: 'Annie Spratt',
  },
  {
    id: 'fabric',
    file: 'fabric.jpg',
    photo: '1558618666-fcd25c85cd64',
    category: 'texture',
    name: '织物纹理',
    credit: 'Five F Cat',
  },
  {
    id: 'paper',
    file: 'paper.jpg',
    photo: '1516414447565-b14be0adf13e',
    category: 'texture',
    name: '纸页书卷',
    credit: 'Thought Catalog',
  },
  {
    id: 'stone',
    file: 'stone.jpg',
    photo: '1550684848-fac1c5b4e853',
    category: 'texture',
    name: '石材肌理',
    credit: 'Pawel Czerwinski',
  },
  {
    id: 'product',
    file: 'product.jpg',
    photo: '1505740420928-5e560c06d30e',
    category: 'product',
    name: '极简产品',
    credit: 'C D-X',
  },
  {
    id: 'gadget',
    file: 'gadget.jpg',
    photo: '1526170375885-4d8ecf77b99f',
    category: 'product',
    name: '即时相机',
    credit: 'Enes',
  },
  {
    id: 'bakery',
    file: 'bakery.jpg',
    photo: '1549931319-a545dcf3bc73',
    category: 'still-life',
    name: '全麦切片',
    credit: 'Wesual Click',
  },
  {
    id: 'drink',
    file: 'drink.jpg',
    photo: '1556679343-c7306c1976bc',
    category: 'still-life',
    name: '青柠冷泡',
    credit: 'Unsplash',
  },
  {
    id: 'noodles',
    file: 'noodles.jpg',
    photo: '1569718212165-3a8278d5f624',
    category: 'still-life',
    name: '虾汤拉面',
    credit: 'Unsplash',
  },
  {
    id: 'dessert',
    file: 'dessert.jpg',
    photo: '1565958011703-44f9829ba187',
    category: 'still-life',
    name: '莓果甜品',
    credit: 'Chad Montano',
  },
  {
    id: 'run',
    file: 'run.jpg',
    photo: '1552674605-db6ffd4facb5',
    category: 'people',
    name: '跑道晨练',
    credit: 'Unsplash',
  },
  {
    id: 'lift',
    file: 'lift.jpg',
    photo: '1517836357463-d25dfeac3438',
    category: 'people',
    name: '力量训练',
    credit: 'Victor Freitas',
  },
  {
    id: 'checklist',
    file: 'checklist.jpg',
    photo: '1484480974693-6ca0a78fb36b',
    category: 'still-life',
    name: '清单键盘',
    credit: 'Glenn Carstens-Peters',
  },
  {
    id: 'iris',
    file: 'iris.jpg',
    photo: '1525310072745-f49212b5ac6d',
    category: 'still-life',
    name: '春日鸢尾',
    credit: 'Unsplash',
  },
  {
    id: 'blossom',
    file: 'blossom.jpg',
    photo: '1462275646964-a0e3386b89fa',
    category: 'still-life',
    name: '樱花枝头',
    credit: 'Unsplash',
  },
  {
    id: 'tea',
    file: 'tea.jpg',
    photo: '1544787219-7f47ccb76574',
    category: 'still-life',
    name: '茶点静物',
    credit: 'Unsplash',
  },
  {
    id: 'books',
    file: 'books.jpg',
    photo: '1495446815901-a7297e633e8d',
    category: 'still-life',
    name: '书架书脊',
    credit: 'Kimberly Farmer',
  },
  {
    id: 'notebook',
    file: 'notebook.jpg',
    photo: '1517842645767-c639042777db',
    category: 'still-life',
    name: '钢笔记事本',
    credit: 'Unsplash',
  },
  {
    id: 'trail',
    file: 'trail.jpg',
    photo: '1441974231531-c6227db76b6e',
    category: 'landscape',
    name: '林间小径',
    credit: 'Łukasz Szmigiel',
  },
  {
    id: 'tomato',
    file: 'tomato.jpg',
    photo: '1592924357228-91a4daadcfea',
    category: 'still-life',
    name: '鲜番茄',
    credit: 'Unsplash',
  },
  {
    id: 'kraft',
    file: 'kraft.jpg',
    photo: '1603484477859-abe6a73f9366',
    category: 'texture',
    name: '褶皱牛皮纸',
    credit: 'Unsplash',
  },
];

export type TemplateAssetId = (typeof STOCK_CATALOG)[number]['id'];

export const STOCK_BY_ID: Record<string, StockItem> = Object.fromEntries(
  STOCK_CATALOG.map((s) => [s.id, s]),
);

/** Stable IndexedDB sourceId so we can re-seed without duping. */
export function stockLibrarySourceId(id: string): string {
  return `builtin-stock:${id}`;
}
