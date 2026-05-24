// 問題6：Promise.all の活用
// 3つのAPIリクエストを並列で実行し、すべての結果がそろったら表示してください

function fetchData(name, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${name} のデータ`), delay);
  });
}


// Promise.all を使って並列実行してください
// fetchData("ユーザー", 300)
// fetchData("投稿", 200)
// fetchData("コメント", 500)

// ここに実装
Promise.all([
  fetchData("ユーザー",300),
  fetchData("投稿",200),
  fetchData("コメント",500),
])
.then((result) => {
  console.log(result);
})
