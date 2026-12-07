import { Storage } from './Storage.js';
import { format } from 'date-fns';

export const AppEvents = (() => {
  const editProjectEvent = (todoList, title, project, renderProjects) => {
    project.editProject(title);
    Storage.saveProjects(todoList);
    renderProjects();
  };

  const addProjectEvent = (todoList, Project, renderProjects) => {
    const projectForm = document.querySelector('.add-project-form');
    const projectTitleInput = document.querySelector('.add-project-title');
    projectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      todoList.addProject(new Project(projectTitleInput.value));
      Storage.saveProjects(todoList);
      projectForm.reset();
      renderProjects();
    });
  };

  const deleteProjectEvent = (todoList, project, renderProjects) => {
    const currentProject = todoList.getCurrentProject();
    const projects = todoList.getProjects();
    const defaultProject = projects[0];
    if (currentProject === project) todoList.setCurrentProject(defaultProject);
    todoList.deleteProject(project.id);
    Storage.saveProjects(todoList);
    renderProjects();
  };

  const addTodoEvent = (todoList, Todo, renderTodos) => {
    const todoForm = document.querySelector('.add-todo-form');
    const todoTitle = document.getElementById('add-todo-title');
    const todoDueDate = document.getElementById('add-todo-date');
    const todoPriority = document.getElementById('add-todo-priority');
    const todoDescription = document.getElementById('add-todo-description');
    todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentProject = todoList.getCurrentProject();
      const todo = new Todo(
        todoTitle.value,
        todoDescription.value,
        todoDueDate.value,
        todoPriority.value,
      );
      currentProject.addTodo(todo);
      Storage.saveProjects(todoList);
      todoForm.reset();
      renderTodos();
    });
  };

  const editTodoEvent = (
    todoList,
    todo,
    title,
    dueDate,
    priority,
    description,
    renderTodos,
  ) => {
    console.log(title, dueDate);

    todo.editTodo(
      title,
      description,
      format(dueDate, 'dd MMMM yyyy'),
      priority,
    );
    Storage.saveProjects(todoList);
    renderTodos();
  };

  const deleteTodoEvent = (todoList, currentProject, todo, renderTodos) => {
    currentProject.deleteTodo(todo.id);
    Storage.saveProjects(todoList);
    renderTodos();
  };

  return {
    editProjectEvent,
    addProjectEvent,
    deleteProjectEvent,
    addTodoEvent,
    editTodoEvent,
    deleteTodoEvent,
  };
})();
