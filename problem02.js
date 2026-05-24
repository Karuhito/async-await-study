// 問題2：Promise の基本
// 出力される内容と順番を予測してから実行してみましょう

console.log("start");

setTimeout(() => {
  console.log("タイムアウト");
}, 0)

Promise.resolve("Promise 完了").then((value) => {
  console.log(value);
});

console.log("end");

// 予想：start -> Promise 完了 -> end
// 実際の出力：
// setTimeout との違い：

