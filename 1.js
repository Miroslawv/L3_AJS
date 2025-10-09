fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(posts => console.log(posts.sort((first, second) => second.title.length - first.title.length)))

fetch('https://jsonplaceholder.typicode.com/comments')
    .then(response => response.json())
    .then(comments => console.log(comments.sort((first, second) => first.name.localeCompare(second.name))))