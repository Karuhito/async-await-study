# 問題7：逐次処理の実装 まとめ

## コード（正解）

```javascript
async function runSequential(items) {
  for (const item of items) {
    await processItem(item);
  }
}

runSequential(["A", "B", "C", "D"]);
```

## 出力結果（例）

```
処理完了: A (823ms)
処理完了: B (341ms)
処理完了: C (956ms)
処理完了: D (102ms)
```

時間は実行するたびに変わるが、順番は必ず A→B→C→D になる。

---

## なぜ直列になるのか

`await` があることで「終わるまで次のループに進まない」という直列処理になる。

```
ループ1周目：await processItem("A") → A が終わるまで待つ
ループ2周目：await processItem("B") → B が終わるまで待つ
ループ3周目：await processItem("C") → C が終わるまで待つ
ループ4周目：await processItem("D") → D が終わるまで待つ
```

---

## for...of の役割

`for...of` が配列を1つずつ取り出してくれるので、ループの中は1行だけでよい。

```javascript
for (const item of items) {
//        ↑
//   ループのたびに "A", "B", "C", "D" と変わる
  await processItem(item); // ← それを渡すだけ
}
```

| 役割 | 担当 |
|------|------|
| 配列を1つずつ取り出す | `for...of` |
| 終わるまで待つ | `await` |

---

## よくある間違い

### ループ変数ではなく固定の文字列を渡してしまう

```javascript
// NG：ループ1周ごとに A→B→C→D を全部実行（4×4=16回）
for (const item of items) {
  await processItem("A");
  await processItem("B");
  await processItem("C");
  await processItem("D");
}

// OK：item を渡す（1行だけ）
for (const item of items) {
  await processItem(item);
}
```

---

## Promise.all との違い

```
// Promise.all（並列）：全部同時にスタート → 順番は保証されない
Promise.all([
  processItem("A"),
  processItem("B"),
  processItem("C"),
])

// for...of + await（直列）：1つずつ順番に実行 → 順番が保証される
for (const item of items) {
  await processItem(item);
}
```

**前の結果を次の処理に使う必要がない・順番を保証したい場合**は直列処理を使う。

---

## キーワード

- **逐次処理（直列処理）**：1つずつ順番に実行する処理
- **for...of**：配列の各要素を1つずつ取り出すループ
- **await**：Promise が終わるまで次の処理に進まない
