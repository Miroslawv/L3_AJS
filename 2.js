fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(users => {
    const resultUsers = users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
    console.log(resultUsers);
  })
  .catch(error => console.error('Ошибка users:', error));

fetch('https://jsonplaceholder.typicode.com/todos')
  .then(response => response.json())
  .then(toDos => {
    const falsyToDos = toDos.filter(toDo => !toDo.completed);
    console.log(falsyToDos);
  })
  .catch(error => console.error('Ошибка todos:', error));
