// 問題9：Promise.race の応用
// 指定時間内にレスポンスが返らなければタイムアウトエラーを投げる fetchWithTimeout を実装してください

function slowApi() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("APIレスポンス"), 3000);
  });
}

function fetchWithTimeout(promise, timeoutMs) {
  // Promise.race を使って実装してください
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("タイムアウトしました。")), timeoutMs);
  });
  return Promise.race([promise,timeout])
}
ms = Math.random(1,10) * 100;
fetchWithTimeout(slowApi(), ms)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
// 期待する出力：タイムアウトしました
