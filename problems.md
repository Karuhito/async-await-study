# JavaScript 同期・非同期処理 練習問題

---

## 🟢 初級（Lv.1〜3）：基本の理解

### 問題 1：実行順序の予測

次のコードを実行したとき、コンソールに出力される順番を答えてください。

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
```

**問い：** 出力順序はどうなりますか？理由も説明してください。

---

### 問題 2：Promise の基本

次のコードを実行したとき、コンソールに出力される内容と順番を答えてください。

```javascript
console.log("start");

Promise.resolve("Promise 完了").then((value) => {
  console.log(value);
});

console.log("end");
```

**問い：** 出力順序はどうなりますか？`setTimeout` と何が違いますか？

---

### 問題 3：コールバック関数の実装

1秒後にメッセージを表示する関数 `delayLog` を作成してください。  
コールバック関数を使って実装し、使用例の通りに動作するようにしてください。

```javascript
// 実装してください
function delayLog(message, callback) {
  // ここに実装
}

// 使用例
delayLog("Hello!", () => {
  console.log("完了しました");
});
// 1秒後に "Hello!" と "完了しました" が順番に表示される
```

---

## 🟡 中級（Lv.4〜6）：Promise と async/await

### 問題 4：Promise チェーン

以下の関数を使って、「ユーザー取得 → 投稿取得 → コメント取得」の順に処理するコードを **Promise チェーン**で書いてください。

```javascript
function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: "太郎" }), 500);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, title: "最初の投稿" }]), 500);
  });
}

function getComments(postId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 1, body: "良い記事！" }]), 500);
  });
}

// Promise チェーンで実装してください
```

---

### 問題 5：async/await への書き換え

問題4のコードを **async/await** を使って書き直してください。  
また、エラーハンドリングも `try/catch` で追加してください。

```javascript
// async/await で実装してください
async function fetchAll(userId) {
  // ここに実装
}

fetchAll(1);
```

---

### 問題 6：Promise.all の活用

3つのAPIリクエストを**並列**で実行し、すべての結果がそろったら表示するコードを書いてください。  
`Promise.all` を使用してください。

```javascript
function fetchData(name, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${name} のデータ`), delay);
  });
}

// 以下を並列に実行して結果をまとめてください
// fetchData("ユーザー", 300)
// fetchData("投稿", 200)
// fetchData("コメント", 500)
```

---

## 🔴 上級（Lv.7〜10）：実践的な非同期制御

### 問題 7：逐次処理の実装

配列の各要素に対して非同期処理を**順番に（直列で）**実行する関数 `runSequential` を実装してください。  
`Promise.all` を使わず、1つずつ待機して処理すること。

```javascript
function processItem(item) {
  return new Promise((resolve) => {
    const delay = Math.random() * 1000;
    setTimeout(() => {
      console.log(`処理完了: ${item} (${Math.round(delay)}ms)`);
      resolve(item);
    }, delay);
  });
}

async function runSequential(items) {
  // ここに実装（for...of と await を使う）
}

runSequential(["A", "B", "C", "D"]);
// A → B → C → D の順に完了すること
```

---

### 問題 8：エラーハンドリングと再試行

非同期処理が失敗したとき、最大3回まで再試行する `retry` 関数を実装してください。  
3回失敗したら最終的なエラーを投げてください。

```javascript
let attemptCount = 0;

function unstableApi() {
  return new Promise((resolve, reject) => {
    attemptCount++;
    console.log(`試行 ${attemptCount} 回目`);
    if (attemptCount < 3) {
      reject(new Error("APIエラー"));
    } else {
      resolve("成功！");
    }
  });
}

async function retry(fn, maxRetries) {
  // ここに実装
}

retry(unstableApi, 3)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
```

---

### 問題 9：Promise.race の応用

タイムアウト機能付きのフェッチ関数 `fetchWithTimeout` を実装してください。  
指定した時間内にレスポンスが返らなければ、タイムアウトエラーを投げること。

```javascript
function slowApi() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("APIレスポンス"), 3000);
  });
}

function fetchWithTimeout(promise, timeoutMs) {
  // Promise.race を使って実装してください
}

fetchWithTimeout(slowApi(), 1500)
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message));
// → "タイムアウトしました" と表示される
```

---

### 問題 10：非同期キューの実装

**同時実行数を制限**しながら非同期タスクを処理するキュー `AsyncQueue` を実装してください。  
`concurrency` で並列数を制御できるようにすること。

```javascript
class AsyncQueue {
  constructor(concurrency) {
    this.concurrency = concurrency; // 同時実行数
    // ここに必要なプロパティを追加
  }

  add(task) {
    // task は Promise を返す関数
    // ここに実装
  }
}

// 使用例：同時に2つまで実行
const queue = new AsyncQueue(2);

function createTask(name, delay) {
  return () =>
    new Promise((resolve) => {
      console.log(`開始: ${name}`);
      setTimeout(() => {
        console.log(`完了: ${name}`);
        resolve(name);
      }, delay);
    });
}

queue.add(createTask("タスクA", 1000));
queue.add(createTask("タスクB", 500));
queue.add(createTask("タスクC", 800));
queue.add(createTask("タスクD", 300));
// A・B が先に開始 → どちらか完了したら C → D と順次実行
```

---

## 解答のヒント

| 問題 | キーワード |
|------|-----------|
| 1 | イベントループ、マクロタスク |
| 2 | マイクロタスク、Promise キュー |
| 3 | setTimeout、コールバックパターン |
| 4 | `.then()` チェーン |
| 5 | `async/await`、`try/catch` |
| 6 | `Promise.all` |
| 7 | `for...of`、逐次 `await` |
| 8 | 再帰または ループによる再試行 |
| 9 | `Promise.race`、タイムアウト Promise |
| 10 | 並列数制御、キュー管理 |
