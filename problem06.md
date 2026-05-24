# 問題6：Promise.all の活用 まとめ

## コード（正解）

```javascript
Promise.all([
  fetchData("ユーザー", 300),
  fetchData("投稿",    200),
  fetchData("コメント", 500),
])
.then((results) => {
  console.log(results);
});
```

## 出力結果（500ms後）

```
[ 'ユーザー のデータ', '投稿 のデータ', 'コメント のデータ' ]
```

---

## Promise.all とは

複数の Promise を**並列で実行**し、すべての結果がそろったら `.then()` で受け取る。

```javascript
Promise.all( [ Promise1, Promise2, Promise3 ] )
//           ↑                              ↑
//         引数として配列を渡す
.then((results) => {
  // results = [結果1, 結果2, 結果3]（配列で返ってくる）
});
```

---

## 実行タイミング

```
0ms    ┌─ ユーザー（300ms）─────┐
       ├─ 投稿    （200ms）──┐  │
       └─ コメント（500ms）──────────┐
                                    ↓
                               500ms後にまとめて出力
```

3つが**同時にスタート**して、一番遅い処理が終わった時点で結果がまとまって返ってくる。

---

## 直列実行（問題4・5）との違い

```
// 直列（問題4・5）：合計 1500ms かかる
getUser     500ms ─┐
                   └─ getPosts 500ms ─┐
                                      └─ getComments 500ms

// 並列（問題6）：最大 500ms で終わる
fetchData ユーザー  300ms ───┐
fetchData 投稿      200ms ──┤ 全部そろったら出力
fetchData コメント  500ms ──────┘
```

**互いに依存しない処理は `Promise.all` で並列実行すると速くなる。**

---

## 重要なポイント

### 結果の順番は渡した順番通り

```javascript
Promise.all([
  fetchData("ユーザー", 300),  // results[0]
  fetchData("投稿",    200),  // results[1] ← 一番早く終わっても
  fetchData("コメント", 500),  // results[2]
])
// 完了が早くても渡した順番通りに results に入る
```

### よくある間違い

```javascript
// NG：配列ではなく {} で渡している
Promise.all() {
  fetchData("ユーザー", 300);
}

// OK：() の中に [] 配列で渡す
Promise.all([
  fetchData("ユーザー", 300),
])
```

---

## キーワード

- **Promise.all**：複数の Promise を並列実行し、全部終わったら結果をまとめて返す
- **並列実行**：複数の処理を同時にスタートさせること
- **直列実行**：前の処理が終わってから次の処理をスタートさせること
- **結果の順番**：渡した順番通りに保証される
