// 問題1：実行順序の予測
// 出力される順番を予測してから実行してみましょう

console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

// 予想：A -> C -> B
// 実際の出力：A -> C -> B
// 理由：
