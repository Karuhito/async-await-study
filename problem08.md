# 問題8：エラーハンドリングと再試行 まとめ

## コード（正解）

```javascript
async function retry(fn, maxRetries) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
    }
  }
}

retry(unstableApi, 3)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
```

## 出力結果（成功パターン）

```
試行 1 回目
試行 2 回目
試行 3 回目
成功！
```

## 出力結果（失敗パターン：maxRetries=2）

```
試行 1 回目
試行 2 回目
エラー：APIエラー
```

---

## リトライ処理の流れ

```
retry(unstableApi, 3) を呼ぶ
  ↓
1回目：fn() を実行 → 失敗 → i=0, maxRetries-1=2 → まだ再試行
  ↓
2回目：fn() を実行 → 失敗 → i=1, maxRetries-1=2 → まだ再試行
  ↓
3回目：fn() を実行 → 成功 → return で結果を返す
```

---

## 実装のポイント

### 成功したら即 return する

```javascript
return await fn(); // 成功したらそのまま返す
```

### 最後の試行も失敗したらエラーを投げる

```javascript
catch (error) {
  if (i === maxRetries - 1) {
    throw error; // .catch() に伝わる
  }
  // それ以外はそのまま次のループへ
}
```

### catch が空だと失敗時に undefined が返る

```javascript
// NG：3回全部失敗したとき undefined が返ってしまう
catch (error) {
  // 何もしない
}

// OK：最後の失敗はエラーを投げる
catch (error) {
  if (i === maxRetries - 1) {
    throw error;
  }
}
```

---

## .catch() とは

Promise が失敗（reject）したときの処理を書く関数。

```javascript
retry(unstableApi, 3)
  .then((result) => console.log(result))  // 成功したとき
  .catch((err) => console.error(err.message)); // 失敗したとき
```

`async/await` の `try/catch` と対応している。

```javascript
// Promise チェーン
.then((result) => console.log(result))
.catch((err) => console.error(err));

// async/await（同じ処理）
try {
  const result = await retry(unstableApi, 3);
  console.log(result);
} catch (err) {
  console.error(err);
}
```

---

## キーワード

- **リトライ**：失敗したらもう一度試みる処理
- **throw**：エラーを投げる。`.catch()` や外側の `catch` に伝わる
- **`i === maxRetries - 1`**：最後の試行かどうかを判定する条件
- **`.catch()`**：Promise が reject されたときの処理を書く関数
