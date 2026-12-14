
// ========================================
// calculations.js
// 金額・特典・予算の計算
// ========================================

// 金額をカンマ区切りで表示
function formatPrice(price) {
  return Number(price || 0).toLocaleString("ja-JP") + "円";
}

// 商品1つの小計
function calculateSubtotal(price, quantity) {
  return price * quantity;
}

// 買い物リスト全体の合計
function calculateTotal(items) {
  return items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}

// 企業ごとの合計
function calculateCompanyTotal(items, company) {
  return items
    .filter(item => item.company === company)
    .reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
}

// 自分の購入金額
function calculateMyTotal(items) {
  return items
    .filter(item => !item.friendName)
    .reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
}

// 友人ごとの購入金額
function calculateFriendTotal(items, friendName) {
  return items
    .filter(item => item.friendName === friendName)
    .reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
}

// 予算の残額
function calculateRemainingBudget(budget, total) {
  return budget - total;
}

// 特典枚数
function calculateBenefits(total, unit = 2000) {
  if (unit <= 0) return 0;
  return Math.floor(total / unit);
}

// 次の特典までの不足金額
function calculateNextBenefitAmount(total, unit = 2000) {
  if (unit <= 0) return 0;

  const remainder = total % unit;

  if (remainder === 0) return 0;

  return unit - remainder;
}

// 特典までの進捗率
function calculateBenefitProgress(total, unit = 2000) {
  if (unit <= 0) return 0;

  return Math.floor((total % unit) / unit * 100);
}

// 次の特典におすすめの商品を探す
function suggestBenefitProducts(
  products,
  currentTotal,
  unit = 2000
) {
  const remaining = calculateNextBenefitAmount(
    currentTotal,
    unit
  );

  if (remaining === 0) return [];

  return products
    .filter(product => product.price >= remaining)
    .sort((a, b) => a.price - b.price)
    .slice(0, 5);
}

// 送料を含めた合計金額
function calculateTotalWithShipping(total, shipping) {
  return total + Number(shipping || 0);
}

// 友人別の送料按分
function calculateShippingShare(
  friendTotal,
  allTotal,
  shipping
) {
  if (allTotal <= 0) return 0;

  return Math.round(
    shipping * friendTotal / allTotal
  );
}

// 注文ごとの合計金額
function calculateOrderTotal(items, orderId) {
  return items
    .filter(item => item.orderId === orderId)
    .reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
}

