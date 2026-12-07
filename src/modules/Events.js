import { format } from 'date-fns';
import { Storage } from './Storage.js';

export const Events = (() => {
  let navOpen = false;
  const renderProject = (todoList, project, renderApp) => {
    const currentProject = todoList.getCurrentProject();
    if (project === currentProject) return;
    todoList.setCurrentProject(project);
    renderApp();
  };

  const toggleMenu = (menu) => {
    const openedMenus = menu.classList.contains('project-menu')
      ? document.querySelectorAll('.project-menu')
      : document.querySelectorAll('.todo-menu');

    if (!menu.style.display || menu.style.display === 'none') {
      if (openedMenus) {
        openedMenus.forEach(
          (menuElement) => (menuElement.style.display = 'none'),
        );
      }
      menu.style.display = 'block';
    } else menu.style.display = 'none';
  };

  const toggleNav = () => {
    const nav = document.querySelector('.nav');
    const navUiBtn = document.querySelector('.nav-ui-btn');
    navUiBtn.addEventListener('click', () => {
      if (navOpen) {
        nav.classList.remove('--closed');
        navUiBtn.classList.remove('--closed');
        navOpen = false;
      } else {
        nav.classList.add('--closed');
        navUiBtn.classList.add('--closed');
        navOpen = true;
      }
    });
  };

  const editProject = (todoList, titleInput, project, renderProjects) => {
    project.editProject(titleInput.value);
    Storage.saveProjects(todoList);
    renderProjects();
  };

  const addProject = (todoList, Project, render) => {
    const addProjectForm = document.querySelector('.add-project-form');
    const projectInput = document.querySelector('.add-project-title');
    addProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      todoList.addProject(new Project(projectInput.value));
      Storage.saveProjects(todoList);
      addProjectForm.reset();
      render.renderProjects();
    });
  };

  const deleteProject = (todoList, project, renderProjects) => {
    const currentProject = todoList.getCurrentProject();
    const projects = todoList.getProjects();
    if (currentProject === project) todoList.setCurrentProject(projects[0]);
    todoList.deleteProject(project.id);
    Storage.saveProjects(todoList);
    renderProjects();
  };

  const addTodo = (todoList, Todo, render) => {
    const addTodoForm = document.querySelector('.add-todo-form');
    const todoTitle = document.getElementById('add-todo-title');
    const todoDueDate = document.getElementById('add-todo-date');
    const todoPriority = document.getElementById('add-todo-priority');
    const todoDescription = document.getElementById('add-todo-description');
    addTodoForm.addEventListener('submit', (e) => {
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
      addTodoForm.reset();
      render.renderTodos();
    });
  };

  const editTodo = (
    todoList,
    todo,
    titleInput,
    dueDateInput,
    prioritySelect,
    descriptionInput,
    renderTodos,
  ) => {
    todo.editTodo(
      titleInput.value,
      descriptionInput.value,
      format(dueDateInput.value, 'dd MMMM yyyy'),
      prioritySelect.value,
    );
    Storage.saveProjects(todoList);

    renderTodos();
  };

  const deleteTodo = (todoList, currentProject, todo, renderTodos) => {
    currentProject.deleteTodo(todo.id);
    Storage.saveProjects(todoList);
    renderTodos();
  };

  return {
    renderProject,
    toggleMenu,
    toggleNav,
    editProject,
    addProject,
    deleteProject,
    addTodo,
    editTodo,
    deleteTodo,
  };
})();
