
// ========================================
// calculations.js
// 金額・購入数・特典数の計算
// ========================================

// 商品の合計金額
function calculateTotal(cart) {
  return cart.reduce((total, item) => {
    const product = PRODUCTS.find(
      p => p.id === item.productId
    );

    if (!product) return total;

    return total + product.price * (item.quantity || 0);
  }, 0);
}

// 予算の残額
function calculateRemainingBudget(cart, budget) {
  return budget - calculateTotal(cart);
}

// 予算の使用率
function calculateBudgetRate(cart, budget) {
  if (!budget || budget <= 0) return 0;

  return Math.round(
    (calculateTotal(cart) / budget) * 100
  );
}

// 商品の購入個数
function calculateItemCount(cart) {
  return cart.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );
}

// 企業ごとの合計金額
function calculateCompanyTotal(cart, company) {
  return cart.reduce((total, item) => {
    const product = PRODUCTS.find(
      p => p.id === item.productId
    );

    if (!product || product.company !== company) {
      return total;
    }

    return total + product.price * (item.quantity || 0);
  }, 0);
}

// 特典の獲得予定数
function calculateBenefits(cart, benefitSettings = {}) {
  const benefits = {};

  cart.forEach(item => {
    const product = PRODUCTS.find(
      p => p.id === item.productId
    );

    if (!product || !product.benefitId) return;

    const setting = benefitSettings[product.benefitId];

    if (!setting) return;

    const total = product.price * (item.quantity || 0);

    const count = Math.floor(
      total / setting.threshold
    );

    benefits[product.benefitId] =
      (benefits[product.benefitId] || 0) + count;
  });

  return benefits;
}

// 商品追加前後の特典数を比較
function compareBenefits(beforeCart, afterCart, settings = {}) {
  const before = calculateBenefits(beforeCart, settings);
  const after = calculateBenefits(afterCart, settings);

  const result = {};

  Object.keys({
    ...before,
    ...after
  }).forEach(id => {
    result[id] = {
      before: before[id] || 0,
      after: after[id] || 0,
      difference:
        (after[id] || 0) - (before[id] || 0)
    };
  });

  return result;
}

// 自分の購入金額
function calculateMyTotal(cart) {
  return cart
    .filter(item => !item.friendName)
    .reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
}

// 友人の購入金額
function calculateFriendTotal(cart, friendName) {
  return cart
    .filter(item => item.friendName === friendName)
    .reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
}
