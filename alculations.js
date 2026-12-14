
 // ========================================
 // calculations.js
 // ジャンプフェスタ2027
 // 金額・予算・特典・送料の計算
 // ========================================

 // 金額をカンマ区切りで表示
 function formatPrice(price) {
   return Number(price || 0).toLocaleString("ja-JP") + "円";
 }

 // 商品1つの小計
 function calculateSubtotal(price, quantity) {
   return Number(price || 0) * Number(quantity || 0);
 }

 // 買い物リスト全体の合計
 function calculateTotal(items) {
   return items.reduce((total, item) => {
     return total + calculateSubtotal(item.price, item.quantity);
   }, 0);
 }

 // 企業ごとの合計
 function calculateCompanyTotal(items, company) {
   return items
     .filter(item => item.company === company)
     .reduce((total, item) => {
       return total + calculateSubtotal(item.price, item.quantity);
     }, 0);
 }

 // 自分の購入金額
 function calculateMyTotal(items) {
   return items
     .filter(item => !item.friendName)
     .reduce((total, item) => {
       return total + calculateSubtotal(item.price, item.quantity);
     }, 0);
 }

 // 友人ごとの購入金額
 function calculateFriendTotal(items, friendName) {
   return items
     .filter(item => item.friendName === friendName)
     .reduce((total, item) => {
       return total + calculateSubtotal(item.price, item.quantity);
     }, 0);
 }

 // 予算の残額
 function calculateRemainingBudget(budget, total) {
   return Number(budget || 0) - Number(total || 0);
 }

 // カート形式で予算残額を計算
 function calculateCartRemainingBudget(cart, budget) {
   return calculateRemainingBudget(
     budget,
     calculateTotal(cart)
   );
 }

 // 予算の使用率
 function calculateBudgetRate(cart, budget) {
   if (!budget || budget <= 0) return 0;

   return Math.round(
     calculateTotal(cart) / budget * 100
   );
 }

 // 商品の購入個数
 function calculateItemCount(items) {
   return items.reduce(
     (total, item) => total + Number(item.quantity || 0),
     0
   );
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

   return remainder === 0 ? 0 : unit - remainder;
 }

 // 特典までの進捗率
 function calculateBenefitProgress(total, unit = 2000) {
   if (unit <= 0) return 0;

   return Math.floor(
     (total % unit) / unit * 100
   );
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

 // 企業別・特典設定に基づく特典獲得予定数
 function calculateBenefitsBySettings(cart, benefitSettings = {}) {
   const benefits = {};

   cart.forEach(item => {
     const product = PRODUCTS.find(
       product => product.id === item.productId
     );

     if (!product || !product.benefitId) return;

     const setting = benefitSettings[product.benefitId];

     if (!setting || !Number(setting.threshold)) return;

     const amount = calculateSubtotal(
       item.price,
       item.quantity
     );

     const count = Math.floor(
       amount / Number(setting.threshold)
     );

     benefits[product.benefitId] =
       (benefits[product.benefitId] || 0) + count;
   });

   return benefits;
 }

 // 特典数の比較
 function compareBenefits(beforeCart, afterCart, settings = {}) {
   const before = calculateBenefitsBySettings(
     beforeCart,
     settings
   );

   const after = calculateBenefitsBySettings(
     afterCart,
     settings
   );

   const result = {};

   Object.keys({ ...before, ...after }).forEach(id => {
     result[id] = {
       before: before[id] || 0,
       after: after[id] || 0,
       difference:
         (after[id] || 0) - (before[id] || 0)
     };
   });

   return result;
 }

 // 送料込みの合計金額
 function calculateTotalWithShipping(total, shipping) {
   return Number(total || 0) + Number(shipping || 0);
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
       return total + calculateSubtotal(item.price, item.quantity);
     }, 0);
 }

