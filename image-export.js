
// ========================================
// image-export.js
// 買い物リストの画像出力
// ========================================

// HTMLを画像に変換する
async function exportShoppingImage(
  elementId,
  fileName = "jump-festa-2027"
) {
  const element = document.getElementById(elementId);

  if (!element) {
    alert("画像にするリストが見つかりません");
    return;
  }

  if (typeof html2canvas === "undefined") {
    alert("画像出力ライブラリが読み込まれていません");
    return;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#fffafd",
      useCORS: true,
      logging: false
    });

    const link = document.createElement("a");

    link.download = fileName + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();

  } catch (error) {
    console.error("画像出力に失敗しました", error);
    alert("画像を保存できませんでした");
  }
}

// 全体リストを画像保存
function exportAllImage() {
  return exportShoppingImage(
    "all-shopping-list",
    "JF2027_all"
  );
}

// 自分用リストを画像保存
function exportMyImage() {
  return exportShoppingImage(
    "my-shopping-list",
    "JF2027_my-list"
  );
}

// 友人用リストを画像保存
function exportFriendImage(friendId) {
  return exportShoppingImage(
    "friend-shopping-list-" + friendId,
    "JF2027_friend-" + friendId
  );
}

// 企業別リストを画像保存
function exportCompanyImage(companyId) {
  return exportShoppingImage(
    "company-shopping-list-" + companyId,
    "JF2027_company-" + companyId
  );
}
