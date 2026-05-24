// 問題4：Promise チェーン
// ユーザー取得 → 投稿取得 → コメント取得 を Promise チェーンで実装してください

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
getUser(1)
  .then((user) => {
    return getPosts(user.id);
  })
  .then((posts) => {
    console.log(posts);
    return getComments(posts[0].id);
  })

  .then((comments) => {
    console.log(comments);
  });
