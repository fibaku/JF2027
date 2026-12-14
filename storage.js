
const STORAGE_KEY = "jumpFesta2027Data";

// データを保存
function saveData(data) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );
    return true;
  } catch (error) {
    console.error("保存に失敗しました", error);
    return false;
  }
}

// データを読み込み
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return null;
    }

    return JSON.parse(saved);
  } catch (error) {
    console.error("読み込みに失敗しました", error);
    return null;
  }
}

// データを削除
function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}

// 初期データ
function getInitialData() {
  return {
    cart: [],
    friends: [],
    orders: [],
    budget: 0,
    favorites: [],
    notes: {},
    purchaseStatus: {},
    selectedMode: "onsite"
  };
}

// 保存データがなければ初期データを使用
function getAppData() {
  return loadData() || getInitialData();
}

// データのバックアップ
function exportBackup() {
  const data = getAppData();

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "jump-festa-2027-backup.json";
  link.click();

  URL.revokeObjectURL(url);
}

// バックアップの復元
function importBackup(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);

        if (
          !data ||
          typeof data !== "object" ||
          !Array.isArray(data.cart) ||
          !Array.isArray(data.friends)
        ) {
          throw new Error("バックアップ形式が正しくありません");
        }

        saveData(data);
        resolve(data);

      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("ファイルを読み込めませんでした"));
    };

    reader.readAsText(file);
  });
}
