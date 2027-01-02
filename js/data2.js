/* 前台完整版內容（index2.0.html）。price 是售價；成本只放 _admin/costs.js，不可寫在這裡。 */
const WA_NUMBER = ''; /* 待填：你的 UK WhatsApp 號碼（例：447700900123，唔使加 + 號） */
const PROMO_TEXT = '情人節早鳥活動｜優惠：滿 HK$4,000 減 HK$320；滿 HK$8,000 減 HK$980；滿 HK$15,000 減 HK$1,550。1月18日前落訂，落訂鎖定金價，目標農曆新年前收到。（金價每天浮動，價格會更新）所有想新年、情人節前收到可以最後衝刺✨🎁';
const V = 'https://www.vancleefarpels.com/hk/zh/collections/jewelry/alhambra/';

const ITEMS = [
  /* ===== Harry Winston ===== */
  {
    name: '單石圓鑽戒指（Solitaire 圓形明亮式切工）', compare: true,
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/zh-hant/products/solitaire-engagement-rings-by-harry-winston/solitaire-round-brilliant-engagement-ring/carat-weight-100-rgdprd010nss',
    brandImgs: [
      'img/brand/hw-solitaire-1.jpg',
      'img/brand/hw-solitaire-2.jpg',
      'img/brand/hw-solitaire-3.jpg',
      'img/brand/hw-solitaire-4.jpg'
    ],
    options: [
      { id: 'r101', ct: '1 卡', kind: '天然鑽', name: '1 卡，天然鑽', price: 69800 },
      { id: 'r102', ct: '1 卡', kind: '人工鑽', name: '1 卡，培育鑽', price: 13900 },
      { id: 'r103', ct: '1.5 卡', kind: '天然鑽', name: '1.5 卡，天然鑽', price: 159000 },
      { id: 'r104', ct: '1.5 卡', kind: '人工鑽', name: '1.5 卡，培育鑽', price: 19780 }
    ],
    details: ['鉑金', 'D 色', 'VVS2', '3EX 切工', '無螢光（N）']
  },
  {
    name: 'HW Logo 訂婚鑽戒', compare: true,
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/zh-hant/products/hw-logo-by-harry-winston/hw-logo-round-brilliant-diamond-engagement-ring/carat-weight-050-rgdprd005hwl',
    brandImgs: [
      'img/brand/hw-logo-1.jpg',
      'img/brand/hw-logo-2.jpg',
      'img/brand/hw-logo-3.jpg',
      'img/brand/hw-logo-4.jpg',
      'img/brand/hw-logo-5.jpg'
    ],
    options: [
      { id: 'hwl101', ct: '1 卡', kind: '天然鑽', name: '1 卡，天然鑽', price: 70300 },
      { id: 'hwl102', ct: '1 卡', kind: '人工鑽', name: '1 卡，培育鑽', price: 14400 },
      { id: 'hwl103', ct: '1.5 卡', kind: '天然鑽', name: '1.5 卡，天然鑽', price: 159500 },
      { id: 'hwl104', ct: '1.5 卡', kind: '人工鑽', name: '1.5 卡，培育鑽', price: 20280 }
    ],
    details: ['鉑金', 'D 色', 'VVS2', '3EX 切工', '無螢光（N）']
  },
  {
    name: '圓形明亮式切工鑽石耳環（一對）',
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/zh-hant/products/classics-by-harry-winston/round-brilliant-diamond-earstuds-esdprd010si',
    brandImgs: [
      'img/brand/hw-earstuds-1.jpg',
      'img/brand/hw-earstuds-2.jpg'
    ],
    options: [
      { id: 'p101', name: '每隻 50 份（一對）', price: 4980 },
      { id: 'p102', name: '每隻 1 卡（一對）', price: 6870 },
      { id: 'p103', name: '每隻 1.5 卡（一對）', price: 9560 }
    ],
    details: ['培育鑽石', 'D 色', '圓形明亮式切工', '鉑金']
  },
  {
    name: 'Lily Cluster 鑽石吊墜（小號）',
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/en/products/lily-cluster-by-harry-winston/lily-cluster-diamond-pendant-small-pedysm1mlc',
    brandImgs: [
      'img/brand/hw-lily-pendant-sm-1.jpg',
      'img/brand/hw-lily-pendant-sm-2.jpg',
      'img/brand/hw-lily-pendant-sm-3.jpg',
      'img/brand/hw-lily-pendant-sm-4.jpg'
    ],
    options: [{ id: 'hwlc1', name: '小號（可選 18K 黃金／鉑金款）', price: 8680 }],
    details: ['18K 金／鉑金可選', '培育鑽石']
  },
  {
    name: 'Lily Cluster 鉑金鑽石墜鍊（大型）',
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/zh-hant/products/lily-cluster-by-harry-winston/lily-cluster-diamond-pendant-large-pedpmqrflc',
    brandImgs: [
      'img/brand/hw-lily-pendant-lg-1.jpg',
      'img/brand/hw-lily-pendant-lg-2.jpg',
      'img/brand/hw-lily-pendant-lg-3.jpg',
      'img/brand/hw-lily-pendant-lg-4.jpg'
    ],
    options: [{ id: 'hwlc2', name: '大型', price: 14880 }],
    details: ['鉑金', '培育鑽石']
  },
  {
    name: 'Lily Cluster 單花鑽石手鏈（小號）',
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/en/products/lily-cluster-by-harry-winston/lily-cluster-diamond-single-motif-bracelet-small-brdpsm1mlc',
    brandImgs: ['img/brand/hw-lily-bracelet-sm-1.jpg'],
    options: [{ id: 'hwlb1', name: '小號', price: 8560 }],
    details: ['鉑金', '培育鑽石']
  },
  {
    name: 'Diamond Loop 系列鑽石墜飾（大號）',
    brand: 'Harry Winston',
    link: 'https://www.harrywinston.com/zh-hant/products/diamond-loop-by-harry-winston/diamond-loop-full-motif-diamond-pendant-pedprpmel4c',
    brandImgs: ['img/brand/hw-diamond-loop-lg-1.jpg'],
    options: [{ id: 'hwdl1', name: '大號（寶石／全鑽可選）', price: 16680 }],
    details: ['鉑金', '培育鑽石', '可選海藍寶／藍寶石／紅寶石／粉藍寶／全鑽']
  },

  /* ===== Graff ===== */
  {
    name: '祖母綠形切割鑽石吊墜',
    brand: 'Graff',
    link: 'https://www.graff.com/hk-zh/jewellery-collections/view-by-collection/classic-graff/classic-graff-pendants/emerald-cut-diamond-pendant/EPT01ALL_EPT01ALL.html',
    brandImgs: [
      'img/brand/graff-pendant-1.jpg',
      'img/brand/graff-pendant-2.jpg'
    ],
    options: [
      { id: 'n102', name: '1 卡', price: 9780 },
      { id: 'n103', name: '1.5 卡', price: 12030 }
    ],
    details: ['培育鑽石', 'D 色', '950 鉑金']
  },

  /* ===== Van Cleef & Arpels ===== */
  {
    name: 'Sweet Alhambra 耳環（鑽石）',
    brand: 'Van Cleef & Arpels',
    link: V + 'vcaro85500---sweet-alhambra-earstuds.html',
    brandImgs: [
      'img/brand/vca-sweet-earstuds-1.jpg',
      'img/brand/vca-sweet-earstuds-2.jpg',
      'img/brand/vca-sweet-earstuds-3.jpg',
      'img/brand/vca-sweet-earstuds-4.jpg',
      'img/brand/vca-sweet-earstuds-5.jpg'
    ],
    options: [{ id: 'vca1', name: '一對', price: 5670 }],
    details: ['鉑金', '培育鑽石']
  },
  {
    name: 'Sweet Alhambra 吊墜（鉑金鑽石版）',
    brand: 'Van Cleef & Arpels',
    link: V + 'vcaro85900---sweet-alhambra-pendant.html',
    brandImgs: [
      'img/brand/vca-sweet-pendant-dia-1.jpg',
      'img/brand/vca-sweet-pendant-dia-2.jpg',
      'img/brand/vca-sweet-pendant-dia-3.jpg',
      'img/brand/vca-sweet-pendant-dia-4.jpg',
      'img/brand/vca-sweet-pendant-dia-5.jpg'
    ],
    options: [{ id: 'vca2', name: '鉑金鑽石版', price: 5980 }],
    details: ['鉑金', '培育鑽石']
  },
  {
    name: 'Sweet Alhambra Mini 吊墜（貝母／寶石）',
    brand: 'Van Cleef & Arpels',
    link: 'https://www.vancleefarpels.com/hk/en/collections/jewelry/alhambra/vcarf69100---sweet-alhambra-pendant.html',
    brandImgs: [
      'img/brand/vca-sweet-pendant-mop-1.jpg',
      'img/brand/vca-sweet-pendant-mop-2.jpg',
      'img/brand/vca-sweet-pendant-mop-3.jpg',
      'img/brand/vca-sweet-pendant-mop-4.jpg',
      'img/brand/vca-sweet-pendant-mop-5.jpg'
    ],
    options: [{ id: 'vca3', name: '18K 金，顏色可任選', price: 4980 }],
    details: ['18K 金', '天然貝母（白貝母／黑瑪瑙／紅玉髓等，顏色可任選）'],
    noDia: true
  },
  {
    name: 'Sweet Alhambra 手鏈',
    brand: 'Van Cleef & Arpels',
    link: V + 'vcarn59k00---sweet-alhambra-bracelet.html',
    brandImgs: [
      'img/brand/vca-sweet-bracelet-1.jpg',
      'img/brand/vca-sweet-bracelet-2.jpg',
      'img/brand/vca-sweet-bracelet-3.jpg',
      'img/brand/vca-sweet-bracelet-4.jpg',
      'img/brand/vca-sweet-bracelet-5.jpg'
    ],
    options: [{ id: 'vca4', name: '18K 金，顏色可任選', price: 4380 }],
    details: ['18K 金', '白貝母／黑瑪瑙／紅玉髓等（顏色可任選）'],
    noDia: true
  },
  {
    name: 'Vintage Alhambra 手鏈，5 枚四葉幸運圖騰',
    brand: 'Van Cleef & Arpels',
    link: V + 'vcard35500---vintage-alhambra-bracelet-5-motifs.html',
    brandImgs: [
      'img/brand/vca-vintage-bracelet-1.jpg',
      'img/brand/vca-vintage-bracelet-2.jpg',
      'img/brand/vca-vintage-bracelet-3.jpg',
      'img/brand/vca-vintage-bracelet-4.jpg'
    ],
    options: [{ id: 'vca5', name: '18K 金，顏色可任選', price: 13560 }],
    details: ['18K 金', '白貝母／黑瑪瑙／紅玉髓等（顏色可任選）'],
    noDia: true
  },
  {
    name: 'Vintage Alhambra 手鏈，5 枚四葉幸運圖騰（鐳射款）',
    brand: 'Van Cleef & Arpels',
    link: V + 'vcarp3jk00---vintage-alhambra-bracelet-5-motifs.html',
    brandImgs: [
      'img/brand/vca-vintage-guilloche-1.jpg',
      'img/brand/vca-vintage-guilloche-2.jpg',
      'img/brand/vca-vintage-guilloche-3.jpg',
      'img/brand/vca-vintage-guilloche-4.jpg'
    ],
    options: [
      { id: 'vca6w', name: '鐳射款 18K 白金版', price: 19880 },
      { id: 'vca6y', name: '鐳射款 18K 黃金版', price: 18880 }
    ],
    details: ['18K 白金／18K 黃金', '鐳射雕紋工藝'],
    noDia: true
  },

  /* ===== Tiffany & Co. ===== */
  {
    name: 'Tiffany Knot 鑲鑽戒指',
    brand: 'Tiffany & Co.',
    link: 'https://www.tiffany.com.hk/zh/jewelry/rings/tiffany-knot-18k-rose-gold-round-brilliant-diamonds-rings-1362110987.html',
    brandImgs: [
      'img/brand/tiffany-knot-1.jpg',
      'img/brand/tiffany-knot-2.jpg',
      'img/brand/tiffany-knot-3.jpg',
      'img/brand/tiffany-knot-4.jpg',
      'img/brand/tiffany-knot-5.jpg'
    ],
    options: [{ id: 'tif1', name: '鑲鑽款（18K 金／玫瑰金／白金可選）', price: 7860 }],
    details: ['可選 18K 金／18K 玫瑰金／18K 白金', '鑲鑽款']
  },
  {
    name: 'Sixteen Stone by Tiffany 戒指',
    brand: 'Tiffany & Co.',
    link: 'https://www.tiffany.tw/jewelry/rings/schlumberger-16-stone-platinum-and-18k-yellow-gold-diamond-rings-1882122011.html',
    brandImgs: [
      'img/brand/tiffany-16stone-1.jpg',
      'img/brand/tiffany-16stone-2.jpg',
      'img/brand/tiffany-16stone-3.jpg',
      'img/brand/tiffany-16stone-4.jpg',
      'img/brand/tiffany-16stone-5.jpg',
      'img/brand/tiffany-16stone-6.jpg'
    ],
    options: [{ id: 'tif2', name: '黃金及鉑金鑲鑽（寶石／全鑽可選）', price: 17880 }],
    details: ['鉑金＋18K 金', '可選藍寶石／紅寶石／全鑽']
  },

  /* ===== Chaumet ===== */
  {
    name: 'Joséphine 2.5 毫米鑽石戒指', compare: true,
    brand: 'Chaumet',
    link: 'https://www.chaumet.com/zh-hk/products/white-gold-ring-2-5mm-diamonds-083590',
    brandImgs: [
      'img/brand/chaumet-josephine-1.jpg',
      'img/brand/chaumet-josephine-2.jpg',
      'img/brand/chaumet-josephine-3.jpg',
      'img/brand/chaumet-josephine-4.jpg'
    ],
    options: [
      { id: 'ch1n', ct: '2.5 毫米', kind: '天然鑽', name: '天然鑽版', price: 9360 },
      { id: 'ch1l', ct: '2.5 毫米', kind: '人工鑽', name: '培育鑽版', price: 6780 }
    ],
    details: ['18K 白金', '2.5 毫米鑲鑽設計']
  },
  {
    name: '海藍寶石和鑽石戒指',
    brand: 'Chaumet',
    link: 'https://www.chaumet.com/zh-hk/products/white-gold-ring-aquamarine-and-diamonds-083297',
    brandImgs: ['img/brand/chaumet-aquamarine-1.jpg'],
    options: [
      { id: 'ch2a', name: '主石 0.6 卡（培育海藍寶）', price: 12600 },
      { id: 'ch2b', name: '主石 1 卡（培育海藍寶）', price: 13700 }
    ],
    details: ['鉑金', '主石：培育海藍寶']
  },

  /* ===== Chanel ===== */
  {
    name: 'Coco Crush 耳環 J13709',
    brand: 'Chanel',
    link: 'https://www.chanel.com/hk-en/fine-jewellery/p/J13709/coco-crush-earrings/',
    brandImgs: ['img/brand/chanel-coco-crush-1.jpg'],
    options: [{ id: 'cn1', name: '一對', price: 9860 }],
    details: ['18K 白金', '鑽石']
  },

  /* ===== Cartier ===== */
  {
    name: 'Juste un Clou 戒指（小號鑲鑽）',
    brand: 'Cartier',
    link: 'https://www.cartier.com/en-hk/jewellery/rings/juste-un-clou/juste-un-clou-ring-small-model-diamonds-CRB4245000',
    brandImgs: ['img/brand/cartier-juc-1.jpg'],
    options: [{ id: 'ct1', name: '小號鑲鑽款', price: 4880 }],
    details: ['鉑金', '培育鑽石']
  },

  /* ===== 其他款式 ===== */
  {
    name: 'Toi et Moi 雙石戒',
    img: 'img/toi-et-moi.jpg', caption: '實物相片',
    options: [{ id: 't101', name: '1 卡水滴形＋1 卡祖母綠形', price: 9488 }],
    details: ['培育鑽石', '鉑金', '附 IGI 證書']
  }
];

/* ===== 周生生系列（chowsangsang.html）===== */
const cssSeq = (p, n) => Array.from({ length: n }, (_, i) => `img/chowsangsang/${p}-${i + 1}.jpg`);
const CSS_ITEMS = [
  {
    name: 'Sanrio characters「Hello Kitty」999.9 黃金金片掛飾',
    sku: '96944D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-hellokitty', 7),
    options: [{ id: 'css1', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 Hello Kitty 保護掛飾套及精美禮盒']
  },
  {
    name: 'Sanrio characters「Kerokerokeroppi」999.9 黃金金片掛飾',
    sku: '96949D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-keroppi', 7),
    options: [{ id: 'css2', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 Kerokerokeroppi 保護掛飾套及精美禮盒']
  },
  {
    name: 'Sanrio characters「My Melody」999.9 黃金金片掛飾',
    sku: '96945D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-mymelody', 7),
    options: [{ id: 'css3', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 My Melody 保護掛飾套及精美禮盒']
  },
  {
    name: 'Sanrio characters「Pochacco」999.9 黃金金片掛飾',
    sku: '96948D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-pochacco', 7),
    options: [{ id: 'css4', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 Pochacco 保護掛飾套及精美禮盒']
  },
  {
    name: 'Sanrio characters「Kuromi」999.9 黃金金片掛飾',
    sku: '96946D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-kuromi', 7),
    options: [{ id: 'css5', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 Kuromi 保護掛飾套及精美禮盒']
  },
  {
    name: 'Sanrio characters「Cinnamoroll」999.9 黃金金片掛飾',
    sku: '96947D', series: 'Sanrio characters',
    imgs: cssSeq('sanrio-cinnamoroll', 7),
    options: [{ id: 'css6', name: '999.9 黃金金片連角色掛飾禮盒', price: 230 }],
    details: ['999.9 足金（約 0.10 克）', '彩繪塗色工藝', '附 Cinnamoroll 保護掛飾套及精美禮盒']
  }
];
