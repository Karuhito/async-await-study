// 問題8：エラーハンドリングと再試行
// 失敗した非同期処理を最大 maxRetries 回まで再試行する retry 関数を実装してください

let attemptCount = 0;

function unstableApi() {
  return new Promise((resolve, reject) => {
    attemptCount++;
    console.log(`試行 ${attemptCount} 回目`);
    if (attemptCount < 3) {
      reject(new Error("APIエラー"));
    } else {
      resolve("成功！");
    }
  });
}

async function retry(fn, maxRetries) {
  // ここに実装
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries -1 ) {
        throw error;
      }
    }
  }
}

retry(unstableApi, 3)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
// 期待する出力：
// 試行 1 回目
// 試行 2 回目
// 試行 3 回目
// 成功！
