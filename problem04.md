# 問題4：Promise チェーン まとめ

## コード（正解）

```javascript
getUser(1)
  .then((user) => {
    return getPosts(user.id);
  })
  .then((posts) => {
    return getComments(posts[0].id);
  })
  .then((comments) => {
    console.log(comments);
  });
```

## 出力結果（1.5秒後）

```
[ { id: 1, body: '良い記事！' } ]
```

---

## データの流れ

```
getUser(1)
  └─ 返り値: { id: 1, name: "太郎" }
               ↓ user.id = 1 を渡す

getPosts(1)
  └─ 返り値: [ { id: 1, title: "最初の投稿" } ]
               ↓ posts[0].id = 1 を渡す（配列なので[0]が必要）

getComments(1)
  └─ 返り値: [ { id: 1, body: "良い記事！" } ]
```

---

## Promise チェーンのルール

### `.then()` の中で必ず `return` する

```javascript
.then((user) => {
  return getPosts(user.id); // return がないと次の .then() に値が渡らない
})
```

### `console.log` を `return` しない

```javascript
// NG：console.log の戻り値は undefined
.then((user) => {
  return console.log(getPosts(user.id)); // Promise { <pending> } と表示される
})

// OK：return は Promise を返す関数に使う
.then((user) => {
  return getPosts(user.id);
})
```

### `Promise { <pending> }` が出たら

Promise オブジェクト自体を `console.log` に渡している。  
結果を表示したいなら次の `.then()` の中で `console.log` する。

---

## コールバックと Promise チェーンの比較

```javascript
// コールバック（ネストが深くなる）
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});

// Promise チェーン（上から下に読める）
getUser(1)
  .then((user) => getPosts(user.id))
  .then((posts) => getComments(posts[0].id))
  .then((comments) => console.log(comments));
```

Promise チェーンは**上から下に流れる**形で書けるのが大きなメリット。

---

## インデントについて

`.then()` を2スペース下げるのは `getUser(1)` の続きであることを示すため。  
動作には関係なく、**読みやすさのためのスタイル**。

```javascript
getUser(1)        // この Promise に対して
  .then(...)      // .then() を繋げている
  .then(...)      // さらに繋げている
```

---

## キーワード

- **Promise チェーン**：`.then()` を繋げて非同期処理を順番に実行する書き方
- **return**：`.then()` の中で次の Promise を返すために必要
- **`Promise { <pending> }`**：Promiseオブジェクト自体を表示してしまっているときに出る
- **オブジェクト**：`.プロパティ名` でアクセス（例：`user.id`）
- **配列**：`[インデックス].プロパティ名` でアクセス（例：`posts[0].id`）
