const CHARAANI_PRODUCTS = [
  {
    id: "charaani-001",
    company: "キャラアニ",
    name: "アクリルスタンド おにぎりVer.",
    price: 1650,
    characters: [
      "越前リョーマ", "手塚国光", "不二周助", "乾 貞治",
      "跡部景吾", "幸村精市", "仁王雅治",
      "丸井ブン太", "白石蔵ノ介", "入江奏多"
    ],
    type: "open",
    variants: 10,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "charaani-onsite",
    memo: "会場先行・特設EC予約可能"
  },
  {
    id: "charaani-002",
    company: "キャラアニ",
    name: "ふぉとカードコレクション おにぎりVer.",
    price: 550,
    boxPrice: 5500,
    characters: [
      "越前リョーマ", "手塚国光", "不二周助", "乾 貞治",
      "跡部景吾", "幸村精市", "仁王雅治",
      "丸井ブン太", "白石蔵ノ介", "入江奏多"
    ],
    type: "random",
    variants: 10,
    artworkVariants: 20,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "charaani-onsite",
    memo: "単品550円・BOX5,500円"
  },
  {
    id: "charaani-003",
    company: "キャラアニ",
    name: "きらきら缶バッジコレクション おにぎりVer.",
    price: 550,
    boxPrice: 5500,
    characters: [
      "越前リョーマ", "手塚国光", "不二周助", "乾 貞治",
      "跡部景吾", "幸村精市", "仁王雅治",
      "丸井ブン太", "白石蔵ノ介", "入江奏多"
    ],
    type: "random",
    variants: 10,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "charaani-onsite",
    memo: "単品550円・BOX5,500円"
  },
  {
    id: "charaani-004",
    company: "キャラアニ",
    name: "BIGアクリルスタンド おにぎりVer.",
    price: 4400,
    characters: [
      "越前リョーマ", "手塚国光", "不二周助", "乾 貞治",
      "跡部景吾", "幸村精市", "仁王雅治",
      "丸井ブン太", "白石蔵ノ介", "入江奏多"
    ],
    type: "open",
    variants: 10,
    purchase: ["online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "charaani-online",
    memo: "特設EC先行受注"
  },
  {
    id: "charaani-005",
    company: "キャラアニ",
    name: "きらきらアクリルブロック おにぎりVer.",
    price: 1650,
    characters: [
      "越前リョーマ", "手塚国光", "不二周助", "乾 貞治",
      "跡部景吾", "幸村精市", "仁王雅治",
      "丸井ブン太", "白石蔵ノ介", "入江奏多"
    ],
    type: "open",
    variants: 10,
    purchase: ["online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "charaani-online",
    memo: "特設EC先行受注"
  },
  {
    id: "charaani-006",
    company: "キャラアニ",
    name: "A4クリアファイル2枚セット おにぎりVer.",
    price: 1100,
    characters: [
      "越前リョーマ＆幸村精市",
      "手塚国光＆跡部景吾",
      "不二周助＆乾 貞治",
      "仁王雅治＆丸井ブン太",
      "白石蔵ノ介＆入江奏多"
    ],
    type: "open",
    variants: 5,
    purchase: ["online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "charaani-online",
    memo: "特設EC先行受注"
  }
];

const MEDICOS_PRODUCTS = [

  {
    id: "medicos-001",
    company: "メディコス",
    name: "BIGアクリルスタンド",
    price: 2035,
    characters: [
      "不二周助",
      "観月はじめ",
      "跡部景吾",
      "幸村精市",
      "切原赤也",
      "白石蔵ノ介"
    ],
    type: "open",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "medicos-onsite",
    memo: "価格表記は元資料の2.035円を2,035円として登録。要確認。"
  },

  {
    id: "medicos-002",
    company: "メディコス",
    name: "ミニフォトカードコレクション",
    price: 330,
    boxPrice: 4950,
    characters: [
      "不二周助",
      "観月はじめ",
      "跡部景吾",
      "幸村精市",
      "切原赤也",
      "白石蔵ノ介"
    ],
    type: "random",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "medicos-onsite",
    memo: "単品330円・BOX4,950円"
  },

  {
    id: "medicos-003",
    company: "メディコス",
    name: "ブロマイドセット",
    price: 1485,
    characters: [],
    type: "open",
    variants: 1,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "medicos-onsite",
    memo: "種類情報は未記載"
  },

  {
    id: "medicos-004",
    company: "メディコス",
    name: "クリアカードコレクション",
    price: 495,
    boxPrice: 5940,
    characters: [
      "不二周助",
      "観月はじめ",
      "跡部景吾",
      "幸村精市",
      "切原赤也",
      "白石蔵ノ介"
    ],
    type: "random",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "medicos-onsite",
    memo: "単品495円・BOX5,940円"
  },

  {
    id: "medicos-005",
    company: "メディコス",
    name: "缶バッジコレクション",
    price: 550,
    boxPrice: 3300,
    characters: [
      "不二周助",
      "観月はじめ",
      "跡部景吾",
      "幸村精市",
      "切原赤也",
      "白石蔵ノ介"
    ],
    type: "random",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "medicos-onsite",
    memo: "単品550円・BOX3,300円"
  },

  {
    id: "medicos-006",
    company: "メディコス",
    name: "アクリルブロックコレクション",
    price: 990,
    boxPrice: 5940,
    characters: [
      "不二周助",
      "観月はじめ",
      "跡部景吾",
      "幸村精市",
      "切原赤也",
      "白石蔵ノ介"
    ],
    type: "random",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "medicos-onsite",
    memo: "単品990円・BOX5,940円"
  }

];

const THECHARA_PRODUCTS = [

  {
    id: "thechara-001",
    company: "Theキャラ",
    name: "インスタントフォト風カード winter ver.",
    price: 440,
    boxPrice: 3520,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "遠山金太郎"
    ],
    type: "random",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "set-and-single",
    benefitId: "thechara-onsite",
    memo: "単品440円・セット3,520円"
  },

  {
    id: "thechara-002",
    company: "Theキャラ",
    name: "カンバッジ winter ver.",
    price: 605,
    boxPrice: 4840,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "遠山金太郎"
    ],
    type: "random",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "set-and-single",
    benefitId: "thechara-onsite",
    memo: "単品605円・セット4,840円"
  },

  {
    id: "thechara-003",
    company: "Theキャラ",
    name: "オーロラアクリルチャーム winter ver.",
    price: 990,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "遠山金太郎"
    ],
    type: "open",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "thechara-onsite",
    memo: ""
  },

  {
    id: "thechara-004",
    company: "Theキャラ",
    name: "アクリルフィギュア winter ver.",
    price: 2090,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "遠山金太郎"
    ],
    type: "open",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "thechara-onsite",
    memo: ""
  },

  {
    id: "thechara-005",
    company: "Theキャラ",
    name: "硬質カードケース winter ver.",
    price: 990,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "遠山金太郎"
    ],
    type: "open",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "thechara-onsite",
    memo: ""
  }

];

const ENSKY_PRODUCTS = [

  {
    id: "ensky-001",
    company: "エンスカイ",
    name: "JF2027限定 生ブロマイド",
    price: 1430,
    characters: [],
    type: "open",
    variants: 1,
    purchase: ["onsite"],
    limit: 5,
    limitType: "per-variant",
    benefitId: null,
    memo: "全1種・6枚セット"
  },

  {
    id: "ensky-002",
    company: "エンスカイ",
    name: "JF2027先行 アクリルスタンド",
    price: 1650,
    characters: [
      "不二周助",
      "不二裕太",
      "跡部景吾",
      "仁王雅治",
      "忍足謙也",
      "遠野篤京"
    ],
    type: "open",
    variants: 6,
    purchase: ["onsite"],
    limit: 5,
    limitType: "per-variant",
    benefitId: null,
    memo: "全6種・各種5個まで"
  }

];

const CHUGAI_PRODUCTS = [

  // アクリルフィギュアスタンド
  {
    id: "chugai-001",
    company: "中外鉱業",
    name: "アクリルフィギュアスタンド JF2027代表スーツver.",
    price: 2200,
    characters: [
      "不二周助",
      "跡部景吾",
      "幸村精市",
      "真田弦一郎",
      "仁王雅治",
      "丸井ブン太",
      "切原赤也",
      "木手永四郎",
      "白石蔵ノ介",
      "遠山金太郎",
      "種ヶ島修二",
      "大曲竜次",
      "越知月光",
      "毛利寿三郎"
    ],
    type: "open",
    variants: 14,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "chugai-onsite",
    memo: "2,000円＋税から税込2,200円に換算"
  },

  // トレーディングメタル缶バッジ
  {
    id: "chugai-002",
    company: "中外鉱業",
    name: "トレーディングメタル缶バッジ JF2027代表スーツver.",
    price: 660,
    characters: [
      "不二周助",
      "跡部景吾",
      "幸村精市",
      "真田弦一郎",
      "仁王雅治",
      "丸井ブン太",
      "切原赤也",
      "木手永四郎",
      "白石蔵ノ介",
      "遠山金太郎",
      "種ヶ島修二",
      "大曲竜次",
      "越知月光",
      "毛利寿三郎"
    ],
    type: "random",
    variants: 14,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "chugai-onsite",
    memo: "600円＋税から税込660円に換算"
  },

  // ポラショットコレクション
  {
    id: "chugai-003",
    company: "中外鉱業",
    name: "ポラショットコレクション JF2027代表スーツver.",
    price: 550,
    characters: [
      "不二周助",
      "跡部景吾",
      "幸村精市",
      "真田弦一郎",
      "仁王雅治",
      "丸井ブン太",
      "切原赤也",
      "木手永四郎",
      "白石蔵ノ介",
      "遠山金太郎",
      "種ヶ島修二",
      "大曲竜次",
      "越知月光",
      "毛利寿三郎"
    ],
    type: "random",
    variants: 14,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "box-equivalent",
    benefitId: "chugai-onsite",
    memo: "500円＋税から税込550円に換算"
  },

  // ラゲッジタグ
  {
    id: "chugai-004",
    company: "中外鉱業",
    name: "ラゲッジタグ",
    price: 1320,
    characters: [
      "青学",
      "氷帝",
      "立海",
      "比嘉",
      "四天宝寺",
      "U-17"
    ],
    type: "open",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "chugai-onsite",
    memo: "1,200円＋税から税込1,320円に換算"
  },

  // 携帯用歯ブラシ
  {
    id: "chugai-005",
    company: "中外鉱業",
    name: "携帯用歯ブラシ",
    price: 880,
    characters: [
      "青学",
      "氷帝",
      "立海",
      "比嘉",
      "四天宝寺",
      "U-17"
    ],
    type: "open",
    variants: 6,
    purchase: ["onsite", "online"],
    limit: 5,
    limitType: "per-variant",
    benefitId: "chugai-onsite",
    memo: "800円＋税から税込880円に換算"
  }

];

const SHOWANOTE_PRODUCTS = [

  // テニみくじ
  {
    id: "showa-001",
    company: "ショウワノート",
    name: "テニみくじ",
    price: 500,
    characters: [
      "越前リョーマ",
      "手塚国光",
      "不二周助",
      "跡部景吾",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "種ヶ島修二"
    ],
    type: "random",
    variants: 8,
    purchase: ["onsite"],
    limit: 60,
    limitType: "total",
    benefitId: null,
    memo: "1枚500円・購入制限60回"
  },

  // アクリルパネル
  {
    id: "showa-002",
    company: "ショウワノート",
    name: "アクリルパネル",
    price: 5500,
    characters: [
      "越前リョーマ",
      "手塚国光",
      "不二周助",
      "跡部景吾",
      "幸村精市",
      "柳 蓮二",
      "白石蔵ノ介",
      "種ヶ島修二"
    ],
    type: "open",
    variants: 8,
    purchase: ["online"],
    limit: null,
    limitType: "unknown",
    benefitId: null,
    memo: "ジャンプキャラクターズストア特設サイト通販限定"
  }

];

const JUMPSTORE_PRODUCTS = [

  {
    id: "jcs-001",
    company: "ジャンプキャラクターズストア",
    name: "新テニスの王子様 ゼロ距離クリアファイルコレクション 第1弾",
    price: 660,
    characters: [],
    type: "random",
    variants: 6,
    purchase: ["online"],
    limit: 10,
    limitType: "total",
    benefitId: null,
    memo: "全6種・ランダム1種入り。1注文につき10個まで。BOX販売情報なし。"
  }

];

const ANIMATE_PRODUCTS = [

  {
    id: "animate-001",
    company: "アニメイト（ムービック）",
    name: "アクリルスタンド 決勝メンバー決定戦",
    price: 1650,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "白石蔵ノ介",
      "種ヶ島修二",
      "君島育斗",
      "遠野篤京"
    ],
    type: "open",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: null,
    limitType: "unknown",
    benefitId: null,
    memo: "会場・ジャンプフェスタ通販（受注販売）"
  },

  {
    id: "animate-002",
    company: "アニメイト（ムービック）",
    name: "キャラバッジコレクション 決勝メンバー決定戦",
    price: 550,
    characters: [
      "越前リョーマ",
      "不二周助",
      "跡部景吾",
      "忍足侑士",
      "白石蔵ノ介",
      "種ヶ島修二",
      "君島育斗",
      "遠野篤京"
    ],
    type: "random",
    variants: 8,
    purchase: ["onsite", "online"],
    limit: null,
    limitType: "unknown",
    benefitId: null,
    memo: "全8種ランダム"
  },

  {
    id: "animate-003",
    company: "アニメイト（ムービック）",
    name: "ブロマイドセット 決勝メンバー決定戦",
    price: 880,
    characters: [
      "越前リョーマ",
      "不二周助",
      "白石蔵ノ介",
      "種ヶ島修二",
      "跡部景吾",
      "忍足侑士",
      "君島育斗",
      "遠野篤京"
    ],
    type: "open",
    variants: 2,
    purchase: ["onsite", "online"],
    limit: null,
    limitType: "unknown",
    memo: "A・B各4枚入り",
    groups: [
      {
        name: "A",
        characters: [
          "越前リョーマ",
          "不二周助",
          "白石蔵ノ介",
          "種ヶ島修二"
        ]
      },
      {
        name: "B",
        characters: [
          "跡部景吾",
          "忍足侑士",
          "君島育斗",
          "遠野篤京"
        ]
      }
    ]
  }

];

// 全企業の商品データを統合
const PRODUCTS = [
  ...CHARAANI_PRODUCTS,
  ...MEDICOS_PRODUCTS,
  ...THECHARA_PRODUCTS,
  ...ENSKY_PRODUCTS,
  ...CHUGAI_PRODUCTS,
  ...SHOWANOTE_PRODUCTS,
  ...JUMPSTORE_PRODUCTS,
  ...ANIMATE_PRODUCTS
];

// 企業一覧
const COMPANIES = [
  ...new Set(PRODUCTS.map(product => product.company))
];

// キャラクター一覧
const CHARACTERS = [
  ...new Set(
    PRODUCTS.flatMap(product => product.characters || [])
  )
].sort();

// ========================================
// 特典設定
// ========================================

const BENEFIT_SETTINGS = {
  "charaani-onsite": {
    mode: "threshold",
    threshold: 2000
  },
  "charaani-online": {
    mode: "threshold",
    threshold: 2000
  },

  "medicos-onsite": {
    mode: "fixed",
    count: 1
  },
  "medicos-online": {
    mode: "threshold",
    threshold: 2000
  },

  "thechara-onsite": {
    mode: "threshold",
    threshold: 2000
  },
  "thechara-online": {
    mode: "minimum",
    threshold: 2000,
    count: 1
  },

  "chugai-onsite": {
    mode: "threshold",
    threshold: 2000
  },
  "chugai-online": {
    mode: "threshold",
    threshold: 2000
  }
};

window.BENEFIT_SETTINGS = BENEFIT_SETTINGS;
// 他のJavaScriptファイルから使えるようにする
window.PRODUCTS = PRODUCTS;
window.COMPANIES = COMPANIES;
window.CHARACTERS = CHARACTERS;
