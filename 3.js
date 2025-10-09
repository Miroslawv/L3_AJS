async function sortPostsByTitleLength() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await res.json();
    return data.sort((a, b) => b.title.length - a.title.length);
  } catch (err) {
    console.log(err);
  }
}

sortPostsByTitleLength().then(sorted => console.log(sorted));

async function sortCommentsByName() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const data = await res.json();
    return data.sort((a, b) => a.name.localeCompare(b.name));
  } catch (err) {
    console.log(err);
  }
}

sortCommentsByName().then(sorted => console.log(sorted));

async function extractUserFields() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await res.json();
    return data.map(({ id, name, username, email, phone }) => ({
      id, name, username, email, phone
    }));
  } catch (err) {
    console.log(err);
  }
}

extractUserFields().then(users => console.log(users));

async function getIncompleteToDos() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await res.json();
    return data.filter(item => !item.completed);
  } catch (err) {
    console.log(err);
  }
}

getIncompleteToDos().then(items => console.log(items));
