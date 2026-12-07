import { format } from 'date-fns';

export class Todo {
  constructor(title, description, dueDate, priority) {
    this.title = title;
    this.description = description;
    this.dueDate = format(dueDate, 'dd MMMM yyyy');
    this.priority = priority;
    this.id = crypto.randomUUID();
  }

  editTodo = (title, description, dueDate, priority) => {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  };
}
