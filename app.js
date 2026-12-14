
// ========================================
// app.js
// ジャンプフェスタ2027 買い物リスト
// メイン処理
// ========================================

// アプリのデータ
let appData = getAppData();

// 絞り込み設定
let filterOptions = {
  mode: "onsite",
  company: "all",
  character: "all",
  keyword: "",
  status: "all",
  favoritesOnly: false
};

// 商品の購入状況
function getProductStatus(productId) {
  return appData.purchaseStatus[productId] || "未購入";
}

// 購入状況を変更
function updatePurchaseStatus(productId, status) {
  appData.purchaseStatus[productId] = status;
  saveData(appData);
  renderApp();
}

// 商品を表示する
function getFilteredProducts() {
  return filterProducts(PRODUCTS, {
    ...filterOptions,
    favorites: appData.favorites,
    statusData: appData.purchaseStatus
  });
}

// 商品をカートに追加
function addToCart(productId, character, quantity = 1) {
  const product = PRODUCTS.find(
    item => item.id === productId
  );

  if (!product) return false;

  if (!Number.isInteger(quantity) || quantity < 1) {
    return false;
  }

  const existing = appData.cart.find(item =>
    item.productId === productId &&
    item.character === character
  );

  const currentQuantity = existing
    ? existing.quantity
    : 0;

  // 購入上限チェック
  if (product.limitType === "per-variant") {
    if (currentQuantity + quantity > product.limit) {
      alert("購入上限を超えています");
      return false;
    }
  }

  if (existing) {
    existing.quantity += quantity;
  } else {
    appData.cart.push({
      id: Date.now().toString() + Math.random(),
      productId,
      name: product.name,
      company: product.company,
      price: product.price,
      character,
      quantity,
      friendName: "",
      orderId: "",
      purchaseMode: filterOptions.mode
    });
  }

  saveData(appData);
  renderApp();

  return true;
}

// カートから商品を削除
function removeFromCart(itemId) {
  appData.cart = appData.cart.filter(
    item => item.id !== itemId
  );

  saveData(appData);
  renderApp();
}

// 商品の個数を変更
function updateCartQuantity(itemId, quantity) {
  const item = appData.cart.find(
    item => item.id === itemId
  );

  if (!item) return;

  const product = PRODUCTS.find(
    product => product.id === item.productId
  );

  if (!Number.isInteger(quantity) || quantity < 0) {
    return;
  }

  if (
    product?.limitType === "per-variant" &&
    quantity > product.limit
  ) {
    alert("購入上限を超えています");
    return;
  }

  if (quantity === 0) {
    removeFromCart(itemId);
    return;
  }

  item.quantity = quantity;

  saveData(appData);
  renderApp();
}

// お気に入りキャラを切り替え
function toggleFavorite(character) {
  if (appData.favorites.includes(character)) {
    appData.favorites = appData.favorites.filter(
      item => item !== character
    );
  } else {
    appData.favorites.push(character);
  }

  saveData(appData);
  renderApp();
}

// 予算を設定
function updateBudget(value) {
  const budget = Number(value);

  if (!Number.isFinite(budget) || budget < 0) {
    return;
  }

  appData.budget = budget;
  saveData(appData);
  renderApp();
}

// 友人を追加
function addFriend(name) {
  const friendName = name.trim();

  if (!friendName) return;

  if (appData.friends.includes(friendName)) {
    alert("同じ名前が登録されています");
    return;
  }

  appData.friends.push(friendName);

  saveData(appData);
  renderApp();
}

// 商品を友人に割り当て
function assignFriend(itemId, friendName) {
  const item = appData.cart.find(
    item => item.id === itemId
  );

  if (!item) return;

  item.friendName = friendName;

  saveData(appData);
  renderApp();
}

// 表示モードを変更
function changeMode(mode) {
  filterOptions.mode = mode;

  saveData({
    ...appData,
    selectedMode: mode
  });

  appData.selectedMode = mode;

  renderApp();
}

// 企業で絞り込み
function changeCompany(company) {
  filterOptions.company = company;
  renderApp();
}

// キャラで絞り込み
function changeCharacter(character) {
  filterOptions.character = character;
  renderApp();
}

// 商品検索
function changeKeyword(keyword) {
  filterOptions.keyword = keyword;
  renderApp();
}

// 購入状況の絞り込み
function changeStatus(status) {
  filterOptions.status = status;
  renderApp();
}

// 優先順位を変更
function updatePriority(productId, priority) {
  if (!appData.priority) {
    appData.priority = {};
  }

  appData.priority[productId] = Number(priority);

  saveData(appData);
  renderApp();
}

// 全体の購入金額
function getCartTotal() {
  return calculateTotal(appData.cart);
}

// 自分の購入金額
function getMyTotal() {
  return calculateMyTotal(appData.cart);
}

// 友人の購入金額
function getFriendTotal(friendName) {
  return calculateFriendTotal(
    appData.cart,
    friendName
  );
}

// アプリの描画
function renderApp() {
  if (typeof renderShoppingApp === "function") {
    renderShoppingApp();
  }
}

// 初期化
function initializeApp() {
  appData = getAppData();

  if (!appData.purchaseStatus) {
    appData.purchaseStatus = {};
  }

  if (!appData.priority) {
    appData.priority = {};
  }

  if (!appData.favorites) {
    appData.favorites = [];
  }

  if (!appData.friends) {
    appData.friends = [];
  }

  if (!appData.cart) {
    appData.cart = [];
  }

  filterOptions.mode =
    appData.selectedMode || "onsite";

  saveData(appData);

  renderApp();
}

// ページ読み込み時に起動
document.addEventListener(
  "DOMContentLoaded",
  initializeApp
);
