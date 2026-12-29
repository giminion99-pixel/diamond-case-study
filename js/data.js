/* 前台內容。price 是售價；成本只放在 _admin/costs.js，不可寫在這裡 */
const ITEMS = [
  {
    name: '單石圓鑽戒指', compare: true,
    brandImgs: [
      'img/brand/hw-solitaire-1.jpg',
      'img/brand/hw-solitaire-2.jpg',
      'img/brand/hw-solitaire-3.jpg',
      'img/brand/hw-solitaire-4.jpg'
    ],
    brand: 'Harry Winston', link: 'https://www.harrywinston.com/zh-hant/products/solitaire-engagement-rings-by-harry-winston/solitaire-round-brilliant-engagement-ring/carat-weight-100-rgdprd010nss',
    options: [
      { id: 'r101', ct: '1 卡', kind: '天然鑽', name: '1 卡，天然鑽', price: 69800 },
      { id: 'r102', ct: '1 卡', kind: '人工鑽', name: '1 卡，人工鑽', price: 13900 },
      { id: 'r103', ct: '1.5 卡', kind: '天然鑽', name: '1.5 卡，天然鑽', price: 159000 },
      { id: 'r104', ct: '1.5 卡', kind: '人工鑽', name: '1.5 卡，人工鑽', price: 19780 }
    ],
    details: ['鉑金', 'D 色', 'VVS2', '3EX 切工', '無螢光（N）']
  },
  {
    name: '圓形鑽石耳環（一對）',
    brandImgs: [
      'img/brand/hw-earstuds-1.jpg',
      'img/brand/hw-earstuds-2.jpg'
    ],
    img: 'img/round-studs.jpg', caption: '相中為每隻 50 份及 1 卡',
    brand: 'Harry Winston', link: 'https://www.harrywinston.com/zh-hant/products/classics-by-harry-winston/round-brilliant-diamond-earstuds-esdprd010si',
    options: [
      { id: 'p101', name: '每隻 50 份', price: 4980 },
      { id: 'p102', name: '每隻 1 卡', price: 6870 },
      { id: 'p103', name: '每隻 1.5 卡', price: 9560 }
    ],
    details: ['人工（培育）鑽石', 'D 色', '圓形明亮式切工', '鉑金']
  },
  {
    name: '祖母綠形切割鑽石吊墜',
    brandImgs: [
      'img/brand/graff-pendant-1.jpg',
      'img/brand/graff-pendant-2.jpg'
    ],
    img: 'img/emerald-necklace.jpg', caption: '左：1 卡，右：1.5 卡',
    brand: 'Graff', link: 'https://www.graff.com/hk-zh/jewellery-collections/view-by-collection/classic-graff/classic-graff-pendants/emerald-cut-diamond-pendant/EPT01ALL_EPT01ALL.html',
    options: [{ id: 'n102', name: '1 卡', price: 9780 }, { id: 'n103', name: '1.5 卡', price: 12030 }],
    details: ['人工（培育）鑽石', 'D 色', '950 鉑金']
  },
  {
    name: 'Toi et Moi 雙石戒', img: 'img/toi-et-moi.jpg', caption: '實物相片',
    options: [{ id: 't101', name: '1 卡水滴形＋1 卡祖母綠形', price: 9488 }],
    details: ['人工（培育）鑽石', '鉑金', '附 IGI 證書']
  }
];

/* 品牌正貨：只寫官網簡介有的資料。img/brand/ 是品牌官網相，不可用作自己貨品的 img */
const V = 'https://www.vancleefarpels.com/hk/zh/collections/jewelry/alhambra/';
const OFFICIAL = [
  { brand: 'Van Cleef & Arpels', items: [
    ['Sweet Alhambra 耳環', '鍍銠 18K 白金，圓形鑽石，DEF 色，IF 至 VVS 級', V + 'vcaro85500---sweet-alhambra-earstuds.html', [
      'img/brand/vca-sweet-earstuds-1.jpg',
      'img/brand/vca-sweet-earstuds-2.jpg',
      'img/brand/vca-sweet-earstuds-3.jpg',
      'img/brand/vca-sweet-earstuds-4.jpg',
      'img/brand/vca-sweet-earstuds-5.jpg'
    ]],
    ['Sweet Alhambra 吊墜（鑽石）', '鍍銠 18K 白金，圓形鑽石，DEF 色，IF 至 VVS 級', V + 'vcaro85900---sweet-alhambra-pendant.html', [
      'img/brand/vca-sweet-pendant-dia-1.jpg',
      'img/brand/vca-sweet-pendant-dia-2.jpg',
      'img/brand/vca-sweet-pendant-dia-3.jpg',
      'img/brand/vca-sweet-pendant-dia-4.jpg',
      'img/brand/vca-sweet-pendant-dia-5.jpg'
    ]],
    ['Sweet Alhambra 吊墜（貝母）', '18K 黃金，白貝母，沒有鑽石', 'https://www.vancleefarpels.com/hk/en/collections/jewelry/alhambra/vcarf69100---sweet-alhambra-pendant.html', [
      'img/brand/vca-sweet-pendant-mop-1.jpg',
      'img/brand/vca-sweet-pendant-mop-2.jpg',
      'img/brand/vca-sweet-pendant-mop-3.jpg',
      'img/brand/vca-sweet-pendant-mop-4.jpg',
      'img/brand/vca-sweet-pendant-mop-5.jpg'
    ]],
    ['Sweet Alhambra 手鏈', '18K 玫瑰金，紅玉髓，沒有鑽石', V + 'vcarn59k00---sweet-alhambra-bracelet.html', [
      'img/brand/vca-sweet-bracelet-1.jpg',
      'img/brand/vca-sweet-bracelet-2.jpg',
      'img/brand/vca-sweet-bracelet-3.jpg',
      'img/brand/vca-sweet-bracelet-4.jpg',
      'img/brand/vca-sweet-bracelet-5.jpg'
    ]],
    ['Vintage Alhambra 手鏈，5 枚圖騰', '18K 黃金，紅玉髓，沒有鑽石', V + 'vcard35500---vintage-alhambra-bracelet-5-motifs.html', [
      'img/brand/vca-vintage-bracelet-1.jpg',
      'img/brand/vca-vintage-bracelet-2.jpg',
      'img/brand/vca-vintage-bracelet-3.jpg',
      'img/brand/vca-vintage-bracelet-4.jpg'
    ]]
  ] },
  { brand: 'Chanel', items: [['Coco Crush 耳環 J13709', '18K 白金，鑽石', 'https://www.chanel.com/hk-en/fine-jewellery/p/J13709/coco-crush-earrings/', [
    'img/brand/chanel-coco-crush-1.jpg'
  ]]] },
  { brand: 'Tiffany & Co.', items: [['Tiffany Knot 戒指', '18K 玫瑰金，圓形明亮式鑽石', 'https://www.tiffany.com.hk/zh/jewelry/rings/tiffany-knot-18k-rose-gold-round-brilliant-diamonds-rings-1362110987.html', [
    'img/brand/tiffany-knot-1.jpg',
    'img/brand/tiffany-knot-2.jpg',
    'img/brand/tiffany-knot-3.jpg',
    'img/brand/tiffany-knot-4.jpg',
    'img/brand/tiffany-knot-5.jpg'
  ]]] },
  { brand: 'Chaumet', items: [['Joséphine 2.5 毫米戒指 083590', '18K 白金，鑽石', 'https://www.chaumet.com/zh-hk/products/white-gold-ring-2-5mm-diamonds-083590', [
    'img/brand/chaumet-josephine-1.jpg',
    'img/brand/chaumet-josephine-2.jpg',
    'img/brand/chaumet-josephine-3.jpg',
    'img/brand/chaumet-josephine-4.jpg'
  ]]] },
  { brand: 'Harry Winston', items: [['HW Logo 訂婚鑽戒', '主鑽鑲嵌在 H 和 W 之中', 'https://www.harrywinston.com/zh-hant/products/hw-logo-by-harry-winston/hw-logo-round-brilliant-diamond-engagement-ring/carat-weight-050-rgdprd005hwl', [
    'img/brand/hw-logo-1.jpg',
    'img/brand/hw-logo-2.jpg',
    'img/brand/hw-logo-3.jpg',
    'img/brand/hw-logo-4.jpg',
    'img/brand/hw-logo-5.jpg'
  ]]] }
];
