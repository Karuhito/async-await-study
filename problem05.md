# 問題5：async/await まとめ

## コード（正解）

```javascript
async function fetchAll(userId) {
  try {
    const user     = await getUser(userId);
    const posts    = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (error) {
    console.error(error);
  }
}

fetchAll(1);
```

## 出力結果（1.5秒後）

```
[ { id: 1, body: '良い記事！' } ]
```

---

## async/await とは

`await` を使うと Promise の結果を**変数に入れて待てる**。

```javascript
// Promise チェーン
getUser(1)
  .then((user) => getPosts(user.id))
  .then((posts) => getComments(posts[0].id))
  .then((comments) => console.log(comments));

// async/await（同じ処理・上から順番に読める）
const user     = await getUser(userId);
const posts    = await getPosts(user.id);
const comments = await getComments(posts[0].id);
console.log(comments);
```

`await` = 「この Promise が終わるまで待って、結果を変数に入れて」という意味。

---

## データの流れ

引数はすべて「数値（ID）」を受け取る。

```
getUser(userId)          // 引数: 数値
  └─ 返り値: { id: 1, name: "太郎" }
               ↓ user.id（数値）を渡す

getPosts(user.id)        // 引数: 数値
  └─ 返り値: [{ id: 1, title: "最初の投稿" }]
               ↓ posts[0].id（数値）を渡す

getComments(posts[0].id) // 引数: 数値
  └─ 返り値: [{ id: 1, body: "良い記事！" }]
```

---

## try/catch によるエラーハンドリング

```javascript
async function fetchAll(userId) {
  try {
    const user = await getUser(userId); // ← エラーが出たら catch に飛ぶ
  } catch (error) {
    console.error(error); // エラー内容を表示
  }
}
```

Promise チェーンの `.catch()` に相当する。

---

## 実行優先順位

`async/await` は内部的に Promise と同じなので優先順位は変わらない。

```
① 同期処理
② マイクロタスク（await の再開 / Promise.then）
③ マクロタスク（setTimeout）
```

```javascript
console.log("同期処理");
fetchAll();               // await で一時停止するが同期処理は先に進む
console.log("fetchAllの後");

// 出力：
// 同期処理
// fetchAllの後
// （500ms後）結果が来る
```

`await` は `.then()` を読みやすく書けるようにした糖衣構文なので、問題2で学んだ優先順位がそのまま当てはまる。

---

## キーワード

- **async**：関数が非同期であることを宣言するキーワード。`await` を使うために必要
- **await**：Promise の結果が出るまで待って変数に入れる
- **try/catch**：エラーが発生したときの処理を書く構文
- **糖衣構文**：内部的には同じ処理だが、読みやすく書けるようにした別の書き方
