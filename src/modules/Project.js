export class Project {
  constructor(title, id) {
    this.title = title;
    this.id = id ? id : crypto.randomUUID();
    this.todos = [];
  }

  getTodos = () => this.todos;

  addTodo = (todo) => this.todos.push(todo);

  deleteTodo = (id) => {
    const index = this.todos.findIndex((todo) => todo.id === id);
    this.todos.splice(index, 1);
  };
}
