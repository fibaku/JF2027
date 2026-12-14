// ========================================
// app.js
// ジャンプフェスタ2027 買い物リスト
// メイン処理
// ========================================

// アプリデータ
let appData = getAppData();

// 絞り込み設定
let filterOptions = {
  mode: "onsite",
  company: "",
  character: "",
  keyword: "",
  status: "",
  favoritesOnly: false
};

// HTML表示用の文字列変換
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// 金額表示
function yen(value) {
  return Number(value || 0).toLocaleString("ja-JP") + "円";
}

// 商品情報取得
function getProduct(productId) {
  return PRODUCTS.find(product => product.id === productId);
}

// 購入状況取得
function getProductStatus(productId) {
  return appData.purchaseStatus?.[productId] || "未購入";
}

// 優先順位取得
function getProductPriority(productId) {
  return appData.priority?.[productId] || "medium";
}

// お気に入り判定
function isFavorite(character) {
  return appData.favorites.includes(character);
}


// ========================================
// 購入方法の切り替え
// ========================================

function changeMode(mode) {
  if (!["onsite", "online"].includes(mode)) {
    return;
  }

  filterOptions.mode = mode;
  appData.selectedMode = mode;

  saveData(appData);

  // 選択中のボタンを表示
  document.querySelectorAll(".purchase-type-card").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.type === mode
    );
  });

  renderApp();
}

// ========================================
// 商品の絞り込み
// ========================================

function getFilteredProducts() {
  let products = filterProducts(PRODUCTS, {
    ...filterOptions,
    favorites: appData.favorites,
    statusData: appData.purchaseStatus
  });

  // 優先順位による並び替え
  const sortOrder = document.getElementById("sortOrder")?.value;

  if (sortOrder === "priority") {
    const rank = {
      high: 1,
      medium: 2,
      low: 3
    };

    products.sort((a, b) =>
      rank[getProductPriority(a.id)] -
      rank[getProductPriority(b.id)]
    );
  }

  if (sortOrder === "company") {
    products.sort((a, b) =>
      a.company.localeCompare(b.company, "ja")
    );
  }

  if (sortOrder === "price") {
    products.sort((a, b) => a.price - b.price);
  }

  return products;
}

// ========================================
// 企業・キャラクター選択肢
// ========================================

function initializeFilters() {
  const companySelect =
    document.getElementById("companyFilter");

  const characterSelect =
    document.getElementById("characterFilter");

  if (companySelect) {
    companySelect.innerHTML =
      '<option value="">すべての企業</option>' +
      COMPANIES.map(company =>
        `<option value="${escapeHTML(company)}">
          ${escapeHTML(company)}
        </option>`
      ).join("");
  }

  if (characterSelect) {
    characterSelect.innerHTML =
      '<option value="">すべてのキャラクター</option>' +
      CHARACTERS.map(character =>
        `<option value="${escapeHTML(character)}">
          ${escapeHTML(character)}
        </option>`
      ).join("");
  }
}

// ========================================
// 商品一覧の表示
// ========================================

function renderProducts() {
  const container = document.getElementById("productList");

  if (!container) return;

  const products = getFilteredProducts();

  if (products.length === 0) {
    container.innerHTML =
      '<p class="empty-message">該当する商品がありません。</p>';
    return;
  }

  container.innerHTML = products.map(product => {
    const characters = product.characters || [];
    const status = getProductStatus(product.id);
    const priority = getProductPriority(product.id);

    const characterHTML = characters.length
      ? characters.map(character => `
          <button
            type="button"
            class="character-button"
            data-add-product="${escapeHTML(product.id)}"
            data-character="${escapeHTML(character)}">
            ${escapeHTML(character)}を追加
          </button>
        `).join("")
      : `
          <button
            type="button"
            class="character-button"
            data-add-product="${escapeHTML(product.id)}"
            data-character="">
            商品を追加
          </button>
        `;

    return `
      <article class="product-card">

        <div class="product-card-header">
          <span class="company-name">
            ${escapeHTML(product.company)}
          </span>

          <span class="purchase-status">
            ${escapeHTML(status)}
          </span>
        </div>

        <h3>${escapeHTML(product.name)}</h3>

        <p class="product-price">
          ${yen(product.price)}
        </p>

        ${product.boxPrice ? `
          <p class="box-price">
            BOX：${yen(product.boxPrice)}
          </p>
        ` : ""}

        <p class="product-type">
          ${product.type === "random" ? "ランダム商品" : "選択商品"}
        </p>

        <label>
          購入状況
          <select
            data-status-product="${escapeHTML(product.id)}">
            <option value="未購入" ${status === "未購入" ? "selected" : ""}>未購入</option>
            <option value="購入済み" ${status === "購入済み" ? "selected" : ""}>購入済み</option>
            <option value="売切れ" ${status === "売切れ" ? "selected" : ""}>売切れ</option>
          </select>
        </label>

        <label>
          優先順位
          <select
            data-priority-product="${escapeHTML(product.id)}">
            <option value="high" ${priority === "high" ? "selected" : ""}>必須</option>
            <option value="medium" ${priority === "medium" ? "selected" : ""}>高</option>
            <option value="low" ${priority === "low" ? "selected" : ""}>中</option>
          </select>
        </label>

        ${product.memo ? `
          <p class="product-memo">
            ${escapeHTML(product.memo)}
          </p>
        ` : ""}

        <div class="character-list">
          ${characterHTML}
        </div>

      </article>
    `;
  }).join("");
}

// ========================================
// 購入状況の変更
// ========================================

function updatePurchaseStatus(productId, status) {
  if (!["未購入", "購入済み", "売切れ"].includes(status)) {
    return;
  }

  appData.purchaseStatus[productId] = status;

  saveData(appData);
  renderApp();
}

// ========================================
// 優先順位の変更
// ========================================

function updatePriority(productId, priority) {
  if (!["high", "medium", "low"].includes(priority)) {
    return;
  }

  appData.priority[productId] = priority;

  saveData(appData);
  renderApp();
}

// ========================================
// 商品をカートに追加
// ========================================

function addToCart(productId, character = "", quantity = 1) {
  const product = getProduct(productId);

  if (!product) return false;

  if (!Number.isInteger(quantity) || quantity < 1) {
    return false;
  }

  const existing = appData.cart.find(item =>
    item.productId === productId &&
    item.character === character &&
    item.purchaseMode === filterOptions.mode
  );

  const currentQuantity = existing
    ? existing.quantity
    : 0;

  if (
    product.limitType === "per-variant" &&
    product.limit != null &&
    currentQuantity + quantity > product.limit
  ) {
    alert("購入上限を超えています。");
    return false;
  }

  if (existing) {
    existing.quantity += quantity;
  } else {
    appData.cart.push({
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      productId: product.id,
      name: product.name,
      company: product.company,
      price: product.price,
      character: character,
      quantity: quantity,
      friendName: "",
      orderId: "",
      purchaseMode: filterOptions.mode
    });
  }

  saveData(appData);
  renderApp();

  return true;
}

// ========================================
// 商品を削除
// ========================================

function removeFromCart(itemId) {
  appData.cart = appData.cart.filter(
    item => item.id !== itemId
  );

  saveData(appData);
  renderApp();
}

// ========================================
// 商品の数量変更
// ========================================

function updateCartQuantity(itemId, quantity) {
  const item = appData.cart.find(
    item => item.id === itemId
  );

  if (!item) return;

  if (!Number.isInteger(quantity) || quantity < 0) {
    return;
  }

  if (quantity === 0) {
    removeFromCart(itemId);
    return;
  }

  const product = getProduct(item.productId);

  if (
    product?.limitType === "per-variant" &&
    product.limit != null &&
    quantity > product.limit
  ) {
    alert("購入上限を超えています。");
    return;
  }

  item.quantity = quantity;

  saveData(appData);
  renderApp();
}
// ========================================
// カート・予算・特典・友人管理
// ========================================

// カートを表示

function renderCart() {
  const cartArea = document.getElementById("cartList");
  if (!cartArea) return;

  const totalElement = document.getElementById("cartTotal");

  const total = calculateTotal(appData.cart);

  if (totalElement) {
    totalElement.textContent = yen(total);
  }

  if (appData.cart.length === 0) {
    cartArea.innerHTML = "<p>商品はまだ登録されていません</p>";
    return;
  }

  cartArea.innerHTML = appData.cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${escapeHTML(item.name)}</strong>
        <p>${escapeHTML(item.character || "指定なし")}</p>
        <p>${yen(item.price)} × ${item.quantity}</p>
        <p>小計：${yen(item.price * item.quantity)}</p>
      </div>

      <div>
        <button onclick="updateCartQuantity('${escapeHTML(item.id)}', ${item.quantity - 1})">－</button>
        <span>${item.quantity}</span>
        <button onclick="updateCartQuantity('${escapeHTML(item.id)}', ${item.quantity + 1})">＋</button>
        <button onclick="removeFromCart('${escapeHTML(item.id)}')">削除</button>
      </div>
    </div>
  `).join("");
}


// HTML表示用の文字列処理
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// 総合管理を表示
function renderDashboard() {
  const total = calculateTotal(appData.cart);
  const count = calculateItemCount(appData.cart);
  const remaining = calculateRemainingBudget(
    appData.cart,
    appData.budget
  );

  const totalElement = document.getElementById("totalAmount");
  const remainingElement = document.getElementById("remainingBudget");
  const countElement = document.getElementById("totalItems");

  if (totalElement) {
    totalElement.textContent = formatPrice(total);
  }

  if (remainingElement) {
    remainingElement.textContent =
      appData.budget > 0 ? formatPrice(remaining) : "未設定";
  }

  if (countElement) {
    countElement.textContent = count + "点";
  }

  const budgetInput = document.getElementById("budgetInput");

  if (budgetInput && document.activeElement !== budgetInput) {
    budgetInput.value = appData.budget || "";
  }
}

// 友人一覧を表示
function renderFriends() {
  const area = document.getElementById("friendList");
  if (!area) return;

  area.innerHTML = `
    <div class="friend-add">
      <input id="friendNameInput" placeholder="友人の名前">
      <button onclick="handleAddFriend()">友人を追加</button>
    </div>

    ${appData.friends.map(friend => `
      <div class="friend-item">
        <strong>${escapeHTML(friend)}</strong>
        <span>${formatPrice(calculateFriendTotal(appData.cart, friend))}</span>
      </div>
    `).join("")}
  `;
}

// 友人追加ボタン
function handleAddFriend() {
  const input = document.getElementById("friendNameInput");
  if (!input) return;

  addFriend(input.value);
}

// 友人ごとの金額を計算
function calculateFriendTotal(cart, friendName) {
  return cart
    .filter(item => item.friendName === friendName)
    .reduce((total, item) =>
      total + item.price * item.quantity, 0
    );
}

// 特典表示
function renderBenefits() {
  const area = document.getElementById("benefitList");
  if (!area) return;

  const totals = {};

  appData.cart.forEach(item => {
    const product = PRODUCTS.find(
      p => p.id === item.productId
    );

    if (!product || !product.benefitId) return;

    totals[product.benefitId] =
      (totals[product.benefitId] || 0) +
      product.price * item.quantity;
  });

  area.innerHTML = Object.entries(totals).map(([id, total]) => `
    <div class="benefit-item">
      <strong>${escapeHTML(id)}</strong>
      <p>購入予定金額：${formatPrice(total)}</p>
    </div>
  `).join("") || "<p>対象商品はありません</p>";
}

// ========================================
// イベント設定・バックアップ・画像出力
// ========================================

// 画面全体を更新
function renderShoppingApp() {
  renderDashboard();
  renderCart();
  renderFriends();
  renderBenefits();

  const productList = document.getElementById("productList");

  if (productList) {
    renderProducts();
  }
}

// 商品一覧の描画
function renderProducts() {
  const area = document.getElementById("productList");
  if (!area) return;

  const products = getFilteredProducts();

  if (products.length === 0) {
    area.innerHTML = "<p>該当する商品がありません</p>";
    return;
  }

  area.innerHTML = products.map(product => `
    <div class="product-card">
      <h3>${escapeHTML(product.name)}</h3>
      <p>${escapeHTML(product.company)}</p>
      <p>${formatPrice(product.price)}</p>

      <select id="character-${product.id}">
        ${product.characters.map(character => `
          <option value="${escapeHTML(character)}">
            ${escapeHTML(character)}
          </option>
        `).join("")}
      </select>

      <button onclick="addProductFromCard('${product.id}')">
        カートに追加
      </button>

      <button onclick="toggleFavorite('${product.characters[0] || ""}')">
        お気に入り
      </button>
    </div>
  `).join("");
}

// 商品カードからカートに追加
function addProductFromCard(productId) {
  const select = document.getElementById(
    "character-" + productId
  );

  const character = select ? select.value : "";

  addToCart(productId, character, 1);
}

// イベント設定
function setupEvents() {

  // 購入方法
  document.querySelectorAll(".purchase-type-card").forEach(button => {
    button.addEventListener("click", () => {
      changeMode(button.dataset.type);
    });
  });

  // 商品検索
  document.getElementById("searchInput")?.addEventListener(
    "input",
    event => changeKeyword(event.target.value)
  );

  // 企業絞り込み
  document.getElementById("companyFilter")?.addEventListener(
    "change",
    event => changeCompany(event.target.value || "all")
  );

  // キャラ絞り込み
  document.getElementById("characterFilter")?.addEventListener(
    "change",
    event => changeCharacter(event.target.value || "all")
  );

  // 予算設定
  document.getElementById("budgetInput")?.addEventListener(
    "change",
    event => updateBudget(event.target.value)
  );

  // バックアップ
  document.getElementById("backupButton")?.addEventListener(
    "click",
    () => exportBackup()
  );

  // 復元
  document.getElementById("restoreButton")?.addEventListener(
    "click",
    () => document.getElementById("restoreFile")?.click()
  );

  document.getElementById("restoreFile")?.addEventListener(
    "change",
    async event => {
      const file = event.target.files[0];
      if (!file) return;

      try {
        appData = await importBackup(file);
        renderApp();
        alert("バックアップを復元しました");
      } catch (error) {
        alert("復元に失敗しました：" + error.message);
      }

      event.target.value = "";
    }
  );

  // 画像出力
  document.getElementById("exportAll")?.addEventListener(
    "click",
    () => exportAllImage()
  );

  document.getElementById("exportSelf")?.addEventListener(
    "click",
    () => exportMyImage()
  );

  document.getElementById("exportFriends")?.addEventListener(
    "click",
    () => alert("友人別画像出力は個別リストの実装後に対応します")
  );

  // 下部ナビゲーション
  document.querySelectorAll(".bottom-navigation button").forEach(button => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.target);

      target?.scrollIntoView({
        behavior: "smooth"
      });
    });
  });
}

// ========================================
// 初期化・起動処理
// ========================================

// 企業の選択肢を設定
function setupCompanyFilter() {
  const select = document.getElementById("companyFilter");
  if (!select) return;

  select.innerHTML = `
    <option value="">すべての企業</option>
    ${COMPANIES.map(company => `
      <option value="${escapeHTML(company)}">
        ${escapeHTML(company)}
      </option>
    `).join("")}
  `;
}

// キャラクターの選択肢を設定
function setupCharacterFilter() {
  const select = document.getElementById("characterFilter");
  if (!select) return;

  select.innerHTML = `
    <option value="">すべてのキャラクター</option>
    ${CHARACTERS.map(character => `
      <option value="${escapeHTML(character)}">
        ${escapeHTML(character)}
      </option>
    `).join("")}
  `;
}

// 初期データを補完
function normalizeAppData() {
  appData.purchaseStatus ||= {};
  appData.priority ||= {};
  appData.favorites ||= [];
  appData.friends ||= [];
  appData.cart ||= [];
  appData.orders ||= [];
  appData.notes ||= {};
  appData.budget ||= 0;
}

// アプリ起動
function initializeApp() {
  appData = getAppData();

  normalizeAppData();

  filterOptions.mode =
    appData.selectedMode || "onsite";

  setupCompanyFilter();
  setupCharacterFilter();
  setupEvents();

  saveData(appData);

  renderShoppingApp();
}

// ページ読み込み完了後に起動
document.addEventListener(
  "DOMContentLoaded",
  initializeApp
);
