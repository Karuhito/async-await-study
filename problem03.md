# 問題3：コールバック関数の実装 まとめ

## コード（正解）

```javascript
function delayLog(message, callback) {
  setTimeout(() => {
    console.log(message);
    callback();
  }, 1000);
}

delayLog("Hello!", () => {
  console.log("完了しました");
});
```

## 出力結果（1秒後）

```
Hello!
完了しました
```

---

## コールバック関数とは

「**処理が終わった後に何をするかを外から渡せる**」仕組み。

```javascript
delayLog("Hello!", () => {
  console.log("完了しました"); // ← これがコールバック関数
});
//              ↑
//   引数として渡す「あとで呼び出してほしい関数」
```

呼び出し側が「終わった後の処理」を自由に決められる。

```javascript
// パターンA：完了メッセージを出す
delayLog("Hello!", () => {
  console.log("完了しました");
});

// パターンB：次の処理を始める
delayLog("データ取得中...", () => {
  console.log("次のAPIを呼ぶ");
});
```

---

## よくある間違い

### 間違い1：自分自身を再帰呼び出しする

```javascript
function delayLog(message, callback) {
  delayLog(); // ← 無限ループになる
}
```

### 間違い2：setTimeout で囲まずに即実行する

```javascript
function delayLog(message, callback) {
  console.log(message); // ← 1秒待たずに即実行される
  callback();
}
```

---

## コールバック関数の問題点

連続した非同期処理をコールバックで書くとネストが深くなる（**コールバック地獄**）。

```javascript
delayLog("A", () => {
  delayLog("B", () => {
    delayLog("C", () => {
      // どんどん深くなる...
    });
  });
});
```

この問題を解決するために **Promise**（問題4）と **async/await**（問題5）が登場した。

---

## キーワード

- **コールバック関数**：引数として渡す「あとで呼び出してほしい関数」
- **コールバック地獄**：コールバックのネストが深くなって読みにくくなる状態
- **setTimeout**：指定した時間後にコールバックをマクロタスクキューに登録する関数
