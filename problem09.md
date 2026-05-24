# 問題9：Promise.race の応用 まとめ

## コード（正解）

```javascript
function fetchWithTimeout(promise, timeoutMs) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("タイムアウトしました")), timeoutMs);
  });
  return Promise.race([promise, timeout]);
}

fetchWithTimeout(slowApi(), 1500)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
```

## 出力結果

```
タイムアウトしました
```

---

## Promise.race とは

複数の Promise を競わせて、**一番早く終わった結果を返す**。

```javascript
Promise.race([
  Promise1,  // 300ms で完了
  Promise2,  // 100ms で完了  ← 一番早い → この結果が返る
  Promise3,  // 500ms で完了
])
```

| | 挙動 |
|--|------|
| `Promise.all` | 全部終わるまで待つ |
| `Promise.race` | 一番早く終わったものの結果を返す |

---

## タイムアウト処理の仕組み

「APIの応答」と「タイムアウト用Promise」を競わせる。

```
slowApi()  ── 3000ms後に resolve ──────────────────┐
timeout    ── 1500ms後に reject → 勝ち！ → .catch()へ
```

タイムアウトが先に reject するので `.catch()` が呼ばれる。

---

## resolve と reject

| | 役割 | 伝わる先 |
|--|------|---------|
| `resolve` | 成功を伝える | `.then()` |
| `reject` | 失敗を伝える | `.catch()` |

```javascript
new Promise((_, reject) => {
//           ↑
//  resolve は使わないので _ にする（慣習）
  setTimeout(() => reject(new Error("タイムアウトしました")), timeoutMs);
});
```

---

## 注意点

### Math.random() は引数を受け取らない

```javascript
Math.random(1, 10) // NG：引数は無視される
Math.random()      // OK：0以上1未満のランダムな数を返す
```

---

## キーワード

- **Promise.race**：複数の Promise を競わせて一番早く終わったものの結果を返す
- **reject**：Promise の失敗を伝える関数。`.catch()` に伝わる
- **`_`**：使わない引数の慣習的な名前
- **タイムアウト**：指定時間内に処理が終わらなければエラーにする仕組み
