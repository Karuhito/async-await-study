# 問題2：Promise の基本 まとめ

## コード

```javascript
console.log("start");

Promise.resolve("Promise 完了").then((value) => {
  console.log(value);
});

console.log("end");
```

## 出力結果

```
start
end
Promise 完了
```

---

## なぜこの順番になるのか

`Promise.then` のコールバックは**マイクロタスクキュー**に登録される。  
マイクロタスクキューは同期処理が終わった直後、マクロタスクより先に処理される。

### 実行の流れ

1. `console.log("start")` → 同期処理 → **"start" 出力**
2. `Promise.resolve(...).then(...)` → `.then()` のコールバックがマイクロタスクキューに登録される
3. `console.log("end")` → 同期処理 → **"end" 出力**
4. コールスタックが空になる
5. マイクロタスクキューを処理 → **"Promise 完了" 出力**

---

## キューの優先順位

| 優先順位 | キューの種類 | 何が入るか |
|---------|-------------|-----------|
| 1番目 | コールスタック | 同期処理 |
| 2番目 | マイクロタスクキュー | `Promise.then` など |
| 3番目 | マクロタスクキュー | `setTimeout` など |

```
同期 → Promise → setTimeout
速い ←────────────────→ 遅い
```

## setTimeout と Promise を両方使った場合

```javascript
console.log("start");

setTimeout(() => {
  console.log("タイムアウト");
}, 0);

Promise.resolve("Promise 完了").then((value) => {
  console.log(value);
});

console.log("end");
```

```
start
end
Promise 完了
タイムアウト
```

---

## キーワード

- **マイクロタスクキュー**：`Promise.then` などが入るキュー。マクロタスクより優先される
- **マクロタスクキュー**：`setTimeout` などが入るキュー
- **実行優先順位**：同期 → マイクロタスク → マクロタスク
