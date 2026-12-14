export type CategoryId =
  | 'all'
  | 'relx-devices'
  | 'relx-pods'
  | 'waka'
  | 'pouch-mask';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  badgeLabel?: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: 'RELX' | 'WAKA' | 'WAKUP';
  series: string;
  categoryId: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  stock: number;
  badge: string;
  featured?: boolean;
  shortDescription: string;
  specs: string[];
  imageUrl: string;
  galleryUrls: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'Бүх бүтээгдэхүүн',
    shortName: 'Бүгд',
    description: 'RelxMongolia-ийн бүх албан ёсны бэлэн бүтээгдэхүүнүүд',
  },
  {
    id: 'relx-devices',
    name: 'RELX Төхөөрөмж & Нэг удаагийн',
    shortName: 'RELX Төхөөрөмж',
    description: 'RELX Vibe, Essential, Pocket 10000 болон MagicGo 6000 загварууд',
    badgeLabel: 'RELX Official',
    imageUrl: 'https://cdn.zochil.shop/1312c7ea-2291-4532-9e6b-315495550de9.png',
  },
  {
    id: 'relx-pods',
    name: 'RELX & VIBE Под',
    shortName: 'RELX Под',
    description: 'VIBE под, Vibe Pod Clear болон RELX Pro / Classic под сонголтууд',
    badgeLabel: 'Под',
    imageUrl: 'https://cdn.zochil.shop/5ebec673-cfec-4aec-b694-d872a22b012c.png',
  },
  {
    id: 'waka',
    name: 'WAKA Цуврал',
    shortName: 'WAKA',
    description: 'WAKA Smash2.0 10000, MB6000 Kit, SoPro 1000, WAKA под ба Waka Strip',
    badgeLabel: 'WAKA',
    imageUrl: 'https://cdn.zochil.shop/de15782f-8ec8-4fe0-9502-d1694afa488c.png',
  },
  {
    id: 'pouch-mask',
    name: 'Zimo Pouch & N95 WAKUP',
    shortName: 'Pouch & Маск',
    description: 'Zimo Pouch болон N95 WAKUP агаар цэвэршүүлэгч төхөөрөмжтэй маск',
    badgeLabel: 'Бусад',
    imageUrl: 'https://cdn.zochil.shop/4f839192-7f53-4f75-bee0-587abb0761a8.png',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'relx-629691',
    sku: 'RELX-VIBE-DEV',
    name: 'VIBE DEVICE',
    brand: 'RELX',
    series: 'VIBE',
    categoryId: 'relx-devices',
    priceMnt: 39000,
    originalPriceMnt: 45000,
    stock: 120,
    badge: 'Онцлох · VIBE',
    featured: true,
    shortDescription:
      'RELX VIBE төхөөрөмж — шинэ үеийн ухаалаг дизайн, тогтвортой соролт, VIBE подтой төгс зохицох албан ёсны загвар.',
    specs: [
      'RELX VIBE цувралын албан ёсны төхөөрөмж',
      'USB-C хурдан цэнэглэлт',
      'VIBE под болон Vibe Pod Clear-тай нийцтэй',
      '18+ зөвхөн насанд хүрэгчдэд зориулсан',
    ],
    imageUrl: 'https://cdn.zochil.shop/1312c7ea-2291-4532-9e6b-315495550de9.png',
    galleryUrls: [
      'https://cdn.zochil.shop/1312c7ea-2291-4532-9e6b-315495550de9.png',
      'https://cdn.zochil.shop/690b4db0-a820-4669-91e9-ca443d47a024.png',
      'https://cdn.zochil.shop/377a16a1-cc11-4417-9e19-b3a5a9dabf6d.png',
      'https://cdn.zochil.shop/08b43902-a6c3-46e0-99b8-526101f899b4.png',
    ],
  },
  {
    id: 'relx-770009',
    sku: 'RELX-VIBE-SINGLE',
    name: 'Vibe Single Device',
    brand: 'RELX',
    series: 'VIBE',
    categoryId: 'relx-devices',
    priceMnt: 14000,
    stock: 95,
    badge: 'Шинэ · VIBE',
    featured: true,
    shortDescription:
      'RELX Vibe Single Device — дан төхөөрөмж хэлбэрээр авах хэмнэлттэй сонголт.',
    specs: [
      'Дан Vibe төхөөрөмж (под тусдаа)',
      'Авсаархан, хөнгөн эргономик хийц',
      'USB-C цэнэглэгч оролттой',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/93e8cad6-0ad3-438f-ad23-4b8668e75d71.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/93e8cad6-0ad3-438f-ad23-4b8668e75d71.jpg',
    ],
  },
  {
    id: 'relx-734075',
    sku: 'RELX-ESS-MENTHOL',
    name: 'RELX Essential Black + Menthol Xtra Pod',
    brand: 'RELX',
    series: 'Essential',
    categoryId: 'relx-devices',
    priceMnt: 29000,
    originalPriceMnt: 34000,
    stock: 80,
    badge: 'Багц · Essential',
    featured: true,
    shortDescription:
      'RELX Essential Black төхөөрөмж болон Menthol Xtra под дагалдсан эхлэл багц.',
    specs: [
      'RELX Essential Black төхөөрөмж + Menthol Xtra Pod',
      'Super Smooth™ технологи, гоожихоос хамгаалсан бүтэц',
      'USB-C цэнэглэлт',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/7f08a56f-0003-4abd-a204-398a6a64ae10.png',
    galleryUrls: [
      'https://cdn.zochil.shop/7f08a56f-0003-4abd-a204-398a6a64ae10.png',
    ],
  },
  {
    id: 'relx-703021',
    sku: 'RELX-POCKET-10K',
    name: 'Pocket 10000',
    brand: 'RELX',
    series: 'Pocket 10000',
    categoryId: 'relx-devices',
    priceMnt: 32000,
    originalPriceMnt: 36000,
    stock: 150,
    badge: '10,000 соролт',
    featured: true,
    shortDescription:
      'RELX Pocket 10000 — 10,000 хүртэлх соролттой, зөөлөн амт болон олон төрлийн амтны сонголттой шинэ загвар.',
    specs: [
      '10,000 хүртэлх соролт',
      'Олон төрлийн амтны сонголт (захиалгын тайлбарт амтаа бичнэ үү)',
      'USB-C дахин цэнэглэгддэг',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/9561032e-0b66-4147-88f0-39c076c93c54.png',
    galleryUrls: [
      'https://cdn.zochil.shop/9561032e-0b66-4147-88f0-39c076c93c54.png',
      'https://cdn.zochil.shop/6075d42d-3f35-4f56-a15a-c50446890561.png',
      'https://cdn.zochil.shop/53bcdb2a-d8ff-4e5b-8788-7c2e6e36ec68.png',
      'https://cdn.zochil.shop/e664ecbd-08dd-4211-bf44-f5a76e1df3c5.png',
      'https://cdn.zochil.shop/07cc6053-5871-4710-8d3c-3a2e6f2a4a73.png',
      'https://cdn.zochil.shop/656b2da5-06f5-43e8-a8b5-9aa710dcc50b.png',
    ],
  },
  {
    id: 'relx-678329',
    sku: 'RELX-MAGICGO-6K',
    name: 'MagicGo 6000',
    brand: 'RELX',
    series: 'MagicGo 6000',
    categoryId: 'relx-devices',
    priceMnt: 29000,
    originalPriceMnt: 33000,
    stock: 110,
    badge: '6,000 соролт',
    featured: true,
    shortDescription:
      'RELX MagicGo 6000 — авсаархан хэмжээ, 6,000 соролттой жигд амт дамжуулалт.',
    specs: [
      '6,000 хүртэлх соролт',
      'Халаасанд эвтэйхэн авсаархан хийц',
      'Олон төрлийн амтны сонголт',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/2bee77b1-c514-404c-ac33-d25ce8162f15.png',
    galleryUrls: [
      'https://cdn.zochil.shop/2bee77b1-c514-404c-ac33-d25ce8162f15.png',
      'https://cdn.zochil.shop/bea0cfc2-9786-4874-afb7-85682e0c2d95.png',
      'https://cdn.zochil.shop/b2cd3228-e08c-40af-9290-3ed1d1319690.png',
      'https://cdn.zochil.shop/ce523b17-1c1a-4145-9645-405fbbef30aa.png',
    ],
  },
  {
    id: 'relx-729368',
    sku: 'RELX-VIBE-CLEAR',
    name: 'Vibe Pod Clear',
    brand: 'RELX',
    series: 'VIBE Pod',
    categoryId: 'relx-pods',
    priceMnt: 28000,
    stock: 140,
    badge: 'Шинэ · Clear Pod',
    featured: true,
    shortDescription:
      'Vibe Pod Clear — шингэний үлдэгдэл тод харагдах тунгалаг загварын VIBE под.',
    specs: [
      'Тунгалаг их биетэй, үлдэгдэл хянах боломжтой',
      'RELX VIBE төхөөрөмжид зориулсан',
      'Гоожихоос хамгаалсан олон давхар битүүмжлэл',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/8950872c-9a4e-4e2b-9b75-2584655e8c40.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/8950872c-9a4e-4e2b-9b75-2584655e8c40.jpg',
    ],
  },
  {
    id: 'relx-630041',
    sku: 'RELX-VIBE-POD',
    name: 'VIBE под',
    brand: 'RELX',
    series: 'VIBE Pod',
    categoryId: 'relx-pods',
    priceMnt: 27000,
    stock: 200,
    badge: 'VIBE Под',
    shortDescription:
      'RELX VIBE төхөөрөмжийн албан ёсны солих под — олон төрлийн сэрүүн болон жимсний амттай.',
    specs: [
      'RELX VIBE төхөөрөмжид 100% нийцтэй',
      '7+ төрлийн амтны өргөн сонголт',
      'Албан ёсны битүүмжилсэн савлагаа',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/5ebec673-cfec-4aec-b694-d872a22b012c.png',
    galleryUrls: [
      'https://cdn.zochil.shop/5ebec673-cfec-4aec-b694-d872a22b012c.png',
      'https://cdn.zochil.shop/928e6a49-c4b8-4327-b021-83cc56160968.png',
      'https://cdn.zochil.shop/7e02b634-63b5-4121-8e56-14e8f8d0085b.png',
      'https://cdn.zochil.shop/297fb93f-796d-4971-a3a4-d802fab967cc.png',
      'https://cdn.zochil.shop/222010e4-57e8-42a6-8635-cb26818369ff.png',
    ],
  },
  {
    id: 'relx-629776',
    sku: 'RELX-POD',
    name: 'RELX под',
    brand: 'RELX',
    series: 'RELX Pod',
    categoryId: 'relx-pods',
    priceMnt: 17000,
    stock: 260,
    badge: 'Хамгийн их эрэлттэй',
    featured: true,
    shortDescription:
      'RELX Essential, Infinity, Artisan төхөөрөмжүүдэд таарах албан ёсны RELX под.',
    specs: [
      'FEELM керамик халаагч технологи',
      '9+ төрлийн амтны сонголт',
      'RELX Essential / Infinity загваруудтай нийцтэй',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/42d7adee-359f-4695-bf0f-e51a6c0d2f66.png',
    galleryUrls: [
      'https://cdn.zochil.shop/42d7adee-359f-4695-bf0f-e51a6c0d2f66.png',
      'https://cdn.zochil.shop/d440ec94-14e0-402b-8ff2-ab16622b83f9.png',
      'https://cdn.zochil.shop/1f9775db-16c2-485d-a22a-59e6aa8f691e.png',
      'https://cdn.zochil.shop/dab1a3a0-3657-447d-850b-2661df8ad8b3.png',
      'https://cdn.zochil.shop/443ae26c-2930-4e70-a6ed-b54ef6a5e685.png',
    ],
  },
  {
    id: 'relx-629739',
    sku: 'WAKA-SMASH-2',
    name: 'Smash2.0 10000',
    brand: 'WAKA',
    series: 'Smash 2.0',
    categoryId: 'waka',
    priceMnt: 34000,
    originalPriceMnt: 39000,
    stock: 130,
    badge: 'WAKA · 10K',
    featured: true,
    shortDescription:
      'WAKA Smash 2.0 — 10,000 соролттой, DualMesh технологи бүхий хүчтэй амттай загвар.',
    specs: [
      '10,000 хүртэлх соролт',
      'DualMesh™ тод, өтгөн амт дамжуулалт',
      'USB-C хурдан цэнэглэлт',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/de15782f-8ec8-4fe0-9502-d1694afa488c.png',
    galleryUrls: [
      'https://cdn.zochil.shop/de15782f-8ec8-4fe0-9502-d1694afa488c.png',
      'https://cdn.zochil.shop/40bf3639-2514-4b1e-88fa-23727f4a8cb7.png',
      'https://cdn.zochil.shop/0feda8a1-4d41-4741-80c5-2c8fef5c4050.png',
      'https://cdn.zochil.shop/db967542-c8fd-442b-9893-dcd101ee1fc9.png',
      'https://cdn.zochil.shop/87031627-f578-4ce6-99f0-393f96b44c5a.png',
    ],
  },
  {
    id: 'relx-629719',
    sku: 'WAKA-MB6000-KIT',
    name: 'MB6000 Kit device',
    brand: 'WAKA',
    series: 'MB6000',
    categoryId: 'waka',
    priceMnt: 36000,
    originalPriceMnt: 42000,
    stock: 90,
    badge: 'WAKA · Kit',
    shortDescription:
      'WAKA MB6000 Kit төхөөрөмж — солигддог под системтэй, 6,000 соролтын чадалтай иж бүрдэл.',
    specs: [
      'WAKA MB6000 Kit төхөөрөмж',
      'MB6000 под солих боломжтой',
      'USB-C цэнэглэлт',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/a0da59e1-1213-469b-935e-fc3605e27ed1.png',
    galleryUrls: [
      'https://cdn.zochil.shop/a0da59e1-1213-469b-935e-fc3605e27ed1.png',
      'https://cdn.zochil.shop/2343d110-cc26-4ed5-9f93-d9706ea80d44.png',
      'https://cdn.zochil.shop/c4ec9dbb-fce4-444d-8efa-5baf3ec8fd3e.png',
      'https://cdn.zochil.shop/a9c436c7-cb25-4bb7-97fa-bc65c66c7c5f.png',
      'https://cdn.zochil.shop/c54f1461-7b87-4e56-9d82-c243d15c2205.png',
    ],
  },
  {
    id: 'relx-630050',
    sku: 'WAKA-MB6000-POD',
    name: 'MB6000 под',
    brand: 'WAKA',
    series: 'MB6000',
    categoryId: 'waka',
    priceMnt: 18000,
    stock: 160,
    badge: 'WAKA · 6K Под',
    shortDescription:
      'WAKA MB6000 Kit төхөөрөмжийн албан ёсны солих под — 6,000 хүртэлх соролт.',
    specs: [
      'MB6000 Kit төхөөрөмжтэй нийцтэй',
      '6,000 хүртэлх соролт',
      'Олон төрлийн жимс болон сэрүүн амт',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/c5aa41bc-f9ca-4574-978d-67cc3955387a.png',
    galleryUrls: [
      'https://cdn.zochil.shop/c5aa41bc-f9ca-4574-978d-67cc3955387a.png',
      'https://cdn.zochil.shop/fd9d60d8-6975-409c-b0d6-4184de3f2d91.png',
      'https://cdn.zochil.shop/081a251d-ba83-46f5-ab8c-48e4f0ec073c.png',
      'https://cdn.zochil.shop/0e8bb9a5-ba8a-4711-9b56-2c1f0f05e0b0.png',
      'https://cdn.zochil.shop/617cb7a4-0a3a-4d5f-8c52-3d4a0f4c0199.png',
    ],
  },
  {
    id: 'relx-629735',
    sku: 'WAKA-SOPRO-1000',
    name: 'SoPro 1000',
    brand: 'WAKA',
    series: 'SoPro',
    categoryId: 'waka',
    priceMnt: 19000,
    stock: 140,
    badge: 'WAKA · SoPro',
    shortDescription:
      'WAKA SoPro 1000 — хөнгөн, авсаархан, цэвэрхэн амттай 1,000 соролтын загвар.',
    specs: [
      '1,000 соролтын багтаамж',
      'Mesh Coil жигд амт',
      'Авч явахад хялбар жижиг хэмжээ',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/8b05648e-173c-4009-8d4b-6dc87ea91a1c.png',
    galleryUrls: [
      'https://cdn.zochil.shop/8b05648e-173c-4009-8d4b-6dc87ea91a1c.png',
      'https://cdn.zochil.shop/276cf362-93e9-4c9d-8c12-17c134ea91db.png',
      'https://cdn.zochil.shop/0e673079-99d1-4851-9ad3-780f55f405b6.png',
      'https://cdn.zochil.shop/7a93864d-81ad-48e0-9d14-41edde16b4c9.png',
    ],
  },
  {
    id: 'relx-629779',
    sku: 'WAKA-POD',
    name: 'WAKA под',
    brand: 'WAKA',
    series: 'WAKA Pod',
    categoryId: 'waka',
    priceMnt: 10000,
    stock: 220,
    badge: 'WAKA Под',
    shortDescription:
      'WAKA албан ёсны под — тод амт, боломжийн үнэ, олон амтны өргөн сонголт.',
    specs: [
      'WAKA болон нийцтэй под төхөөрөмжид таарна',
      '7+ амтны сонголт',
      'Битүүмжилсэн шинэ савлагаа',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/dae38a1d-4d55-4ab7-8eef-18895f8cbc18.png',
    galleryUrls: [
      'https://cdn.zochil.shop/dae38a1d-4d55-4ab7-8eef-18895f8cbc18.png',
      'https://cdn.zochil.shop/d0cbee94-49d8-4d43-b3d6-8ad425960d1f.png',
      'https://cdn.zochil.shop/f4ec095e-4264-4794-9c96-1991146556e2.png',
      'https://cdn.zochil.shop/b3781eaf-6e93-45ac-997c-4b825426fc64.png',
    ],
  },
  {
    id: 'relx-678372',
    sku: 'WAKA-STRIP',
    name: 'Waka Strip',
    brand: 'WAKA',
    series: 'Waka Strip',
    categoryId: 'waka',
    priceMnt: 15000,
    stock: 150,
    badge: 'WAKA Strip',
    shortDescription:
      'Waka Strip — ам сэргээх, авч явахад хялбар утаагүй шинэ үеийн сонголт.',
    specs: [
      'Утаагүй, хаана ч хэрэглэхэд тохиромжтой',
      '5 төрлийн сэргээх амтны сонголт',
      'Халаасны авсаархан савлагаа',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/eba42f7e-63fd-49a8-94c5-f5fb8dbceb6e.png',
    galleryUrls: [
      'https://cdn.zochil.shop/eba42f7e-63fd-49a8-94c5-f5fb8dbceb6e.png',
      'https://cdn.zochil.shop/05def302-eebf-4aaa-a441-6cdb1c4c9895.png',
      'https://cdn.zochil.shop/5a7fd0b5-c718-4cfb-ae89-171cb59a7012.png',
      'https://cdn.zochil.shop/ff642f98-cf8b-4612-9a06-b6c657121a11.png',
    ],
  },
  {
    id: 'relx-678375',
    sku: 'ZIMO-POUCH',
    name: 'Zimo Pouch',
    brand: 'RELX',
    series: 'Zimo Pouch',
    categoryId: 'pouch-mask',
    priceMnt: 15000,
    stock: 180,
    badge: 'Утаагүй · Pouch',
    shortDescription:
      'Zimo Pouch — утаагүй, үнэргүй, олон төрлийн сэрүүн амттай шинэ үеийн никотин пауч.',
    specs: [
      'Утаагүй, цэнэг шаардахгүй',
      '7 төрлийн амтны сонголт',
      'Авсаархан дугуй хайрцагтай',
      '18+ бүтээгдэхүүн',
    ],
    imageUrl: 'https://cdn.zochil.shop/4f839192-7f53-4f75-bee0-587abb0761a8.png',
    galleryUrls: [
      'https://cdn.zochil.shop/4f839192-7f53-4f75-bee0-587abb0761a8.png',
      'https://cdn.zochil.shop/c736e686-4351-4a60-8971-7ad2cdddc47f.png',
      'https://cdn.zochil.shop/74b976b3-726d-40cb-a7be-8076e706416b.png',
      'https://cdn.zochil.shop/db3a7a9e-f171-4fa1-8da4-a37ba0a5d5ed.png',
    ],
  },
  {
    id: 'relx-711460',
    sku: 'WAKUP-N95-MASK',
    name: 'N95 WAKUP агаар цэвэршүүлэгч төхөөрөмжтэй маск',
    brand: 'WAKUP',
    series: 'N95 WAKUP',
    categoryId: 'pouch-mask',
    priceMnt: 17250,
    stock: 85,
    badge: 'N95 · Агаар цэвэршүүлэгч',
    shortDescription:
      'N95 WAKUP агаар цэвэршүүлэгч төхөөрөмжтэй маск — Улаанбаатарын утаа, нарийн тоосонцроос хамгаалах ухаалаг шийдэл.',
    specs: [
      'N95 шүүлтүүртэй агаар цэвэршүүлэгч маск',
      'Амьсгалахад хялбар идэвхтэй агаарын урсгал',
      'Шүүлтүүр солих боломжтой',
      'Өдөр тутмын хэрэглээнд тохиромжтой',
    ],
    imageUrl: 'https://cdn.zochil.shop/2192c57d-121c-4119-813d-d5d78f2d167d.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/2192c57d-121c-4119-813d-d5d78f2d167d.jpg',
    ],
  },
  {
    id: 'relx-711466',
    sku: 'WAKUP-N95-REFILL',
    name: 'N95 WAKUP агаар цэвэршүүлэгч төхөөрөмжтэй маскны нөөц',
    brand: 'WAKUP',
    series: 'N95 WAKUP',
    categoryId: 'pouch-mask',
    priceMnt: 17250,
    stock: 100,
    badge: 'N95 · Шүүлтүүр нөөц',
    shortDescription:
      'N95 WAKUP агаар цэвэршүүлэгч төхөөрөмжтэй маскны албан ёсны солих шүүлтүүрийн нөөц багц.',
    specs: [
      'N95 WAKUP масктай 100% нийцтэй',
      'PM2.5 нарийн тоосонцор шүүнэ',
      'Эрүүл ахуйн битүүмжилсэн савлагаа',
    ],
    imageUrl: 'https://cdn.zochil.shop/12838d37-1d04-49b0-827f-13e3e991c9bf.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/12838d37-1d04-49b0-827f-13e3e991c9bf.jpg',
    ],
  },
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
