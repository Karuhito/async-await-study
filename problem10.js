// 問題10：非同期キューの実装
// 同時実行数を制限しながら非同期タスクを処理する AsyncQueue を実装してください

class AsyncQueue {
  constructor(concurrency) {
    this.concurrency = concurrency; // 同時実行数の上限
    // ここに必要なプロパティを追加
    this.running = 0;
    this.queue = [];
    
  }

  add(task) {
    // task は Promise を返す関数
    // ここに実装
    this.running++;
    if (this.running < this.concurrency) {
      createTask(name,delay);
      this.running--;

    } else if (this.running >= this.concurrency) {

    }
  }
}

// 動作確認用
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

const queue = new AsyncQueue(2); // 同時に2つまで実行

queue.add(createTask("タスクA", 1000));
queue.add(createTask("タスクB", 500));
queue.add(createTask("タスクC", 800));
queue.add(createTask("タスクD", 300));

// 期待する動作：
// 開始: タスクA
// 開始: タスクB  ← A・B が同時スタート
// 完了: タスクB  ← B が先に終わる
// 開始: タスクC  ← B 完了後に C がスタート
// 完了: タスクA
// 開始: タスクD
// 完了: タスクC
// 完了: タスクD
