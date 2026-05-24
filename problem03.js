// 問題3：コールバック関数の実装
// 1秒後にメッセージを表示する delayLog 関数を実装してください

function delayLog(message, callback) {
  // ここに実装
  setTimeout(() => {
    console.log(message);
    callback();    
  }, 1000);

}

// 使用例（動作確認用）
delayLog("Hello!", () => {
  console.log("完了しました");
});
// 期待する出力（1秒後）：
// Hello!
// 完了しました
