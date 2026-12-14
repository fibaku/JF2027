
// ========================================
// filters.js
// 商品の絞り込み・検索・並び替え
// ========================================

// 企業で絞り込み
function filterByCompany(products, company) {
  if (!company || company === "all") {
    return products;
  }

  return products.filter(product =>
    product.company === company
  );
}

// キャラクターで絞り込み
function filterByCharacter(products, character) {
  if (!character || character === "all") {
    return products;
  }

  return products.filter(product =>
    product.characters?.includes(character) ||
    product.groups?.some(group =>
      group.characters?.includes(character)
    )
  );
}

// 現地・通販で絞り込み
function filterByPurchaseMode(products, mode) {
  if (!mode || mode === "all") {
    return products;
  }

  return products.filter(product =>
    product.purchase?.includes(mode)
  );
}

// お気に入りキャラの商品だけ表示
function filterByFavorites(products, favorites) {
  if (!favorites || favorites.length === 0) {
    return [];
  }

  return products.filter(product =>
    product.characters?.some(character =>
      favorites.includes(character)
    ) ||
    product.groups?.some(group =>
      group.characters?.some(character =>
        favorites.includes(character)
      )
    )
  );
}

// 商品名で検索
function searchProducts(products, keyword) {
  if (!keyword || !keyword.trim()) {
    return products;
  }

  const searchWord = keyword.trim().toLowerCase();

  return products.filter(product =>
    product.name.toLowerCase().includes(searchWord) ||
    product.company.toLowerCase().includes(searchWord) ||
    product.characters?.some(character =>
      character.toLowerCase().includes(searchWord)
    )
  );
}

// 購入状況で絞り込み
function filterByStatus(products, statusData, status) {
  if (!status || status === "all") {
    return products;
  }

  return products.filter(product =>
    (statusData[product.id] || "未購入") === status
  );
}

// 優先順位で並び替え
function sortByPriority(items, priorityData) {
  return [...items].sort((a, b) => {
    const priorityA = priorityData[a.id] ?? 999;
    const priorityB = priorityData[b.id] ?? 999;

    return priorityA - priorityB;
  });
}

// 価格の安い順
function sortByPriceAsc(products) {
  return [...products].sort(
    (a, b) => a.price - b.price
  );
}

// 価格の高い順
function sortByPriceDesc(products) {
  return [...products].sort(
    (a, b) => b.price - a.price
  );
}

// 商品をまとめて絞り込む
function filterProducts(products, options = {}) {
  let result = [...products];

  if (options.mode) {
    result = filterByPurchaseMode(result, options.mode);
  }

  if (options.company) {
    result = filterByCompany(result, options.company);
  }

  if (options.character) {
    result = filterByCharacter(result, options.character);
  }

  if (options.keyword) {
    result = searchProducts(result, options.keyword);
  }

  if (options.favoritesOnly) {
    result = filterByFavorites(
      result,
      options.favorites || []
    );
  }

  if (options.status) {
    result = filterByStatus(
      result,
      options.statusData || {},
      options.status
    );
  }

  return result;
}
