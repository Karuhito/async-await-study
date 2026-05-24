// 問題7：逐次処理の実装
// 配列の各要素を順番に（直列で）非同期処理する runSequential を実装してください

function processItem(item) {
  return new Promise((resolve) => {
    const delay = Math.random() * 1000;
    setTimeout(() => {
      console.log(`処理完了: ${item} (${Math.round(delay)}ms)`);
      resolve(item);
    }, delay);
  });
}

async function runSequential(items) {
  // for...of と await を使って実装してください
  for (const item of items ) {
    await processItem(item);
  }
}

runSequential(["A", "B", "C", "D"]);
// 期待する動作：A → B → C → D の順に完了すること
