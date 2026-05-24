// 問題5：async/await への書き換え
// 問題4のコードを async/await で書き直し、try/catch でエラーハンドリングを追加してください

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

async function fetchAll(userId) {
  // ここに実装
  try {
    const user = await getUser(userId);
    console.log(user);

    const posts = await getPosts(user.id);
    console.log(posts);

    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (error) {
    console.error(error);
  }
}

fetchAll(1);
