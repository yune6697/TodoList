import { createElement } from './createElement.js';
import { Events } from './Events.js';
import { RenderForm } from './RenderForm.js';
import calenderIcon from '../icons/calendar-days-solid-full.svg';
import ellipsisIcon from '../icons/ellipsis-solid-full.svg';

export const Render = (todoList) => {
  const projects = todoList.getProjects();

  const renderProjects = () => {
    const projectList = document.querySelector('.project-list');
    const currentProject = todoList.getCurrentProject();
    const projectTitle = document.querySelector('.main-title');
    projectTitle.textContent = currentProject.title;
    projectList.textContent = '';
    projects.forEach((project) => {
      const projectLi = createElement('li', {
        class: 'project-item',
      });
      const projectLiEvent = () =>
        Events.renderProject(todoList, project, renderApp);
      projectLi.addEventListener('click', projectLiEvent);
      if (project === currentProject)
        projectLi.classList.add('current-project');
      const projectSpan = createElement(
        'span',
        { class: 'project-title' },
        project.title,
      );
      const projectIcon = createElement('img', {
        src: project.id === 'default' ? calenderIcon : ellipsisIcon,
      });
      if (project.id === 'default') {
        projectLi.append(projectSpan, projectIcon);
        projectList.appendChild(projectLi);
        return;
      }
      const menuBtn = createElement('button', {
        class: 'menu-btn',
      });
      const menu = createElement('ul', {
        class: 'project-menu',
      });
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Events.toggleMenu(menu);
      });
      const menuIcon = createElement('img', { src: ellipsisIcon });
      const menuEditItem = createElement(
        'ul',
        {
          class: 'project-menu-item',
        },
        'Edit',
      );
      menuEditItem.addEventListener('click', () =>
        RenderForm.editProjectForm(
          todoList,
          project,
          projectLi,
          projectLiEvent,
          renderProjects,
        ),
      );
      const menuDeleteItem = createElement(
        'ul',
        {
          class: 'project-menu-item',
        },
        'Delete',
      );
      menuDeleteItem.addEventListener('click', () =>
        Events.deleteProject(todoList, project, renderProjects),
      );
      menu.append(menuEditItem, menuDeleteItem);
      menuBtn.append(menuIcon, menu);
      projectLi.append(projectSpan, menuBtn);
      projectList.appendChild(projectLi);
    });
  };

  const renderTodos = () => {
    const currentProject = todoList.getCurrentProject();
    const mainContent = document.querySelector('.main-content');
    mainContent.textContent = '';
    const todos = currentProject.getTodos();
    todos.forEach((todo) => {
      const todoCard = createElement('div', { class: 'todo-card' });
      const todoCardLeft = createElement('div', { class: 'todo-card-left' });
      const todoCheckBtn = createElement('button', { class: 'todo-check-btn' });
      todoCheckBtn.addEventListener('click', () =>
        Events.deleteTodo(todoList, currentProject, todo, renderTodos),
      );
      const todoCardRight = createElement('div', { class: 'todo-card-right' });
      const todoContentTop = createElement('div', {
        class: 'todo-content-top',
      });
      const todoContentBottom = createElement('div', {
        class: 'todo-content-bottom',
      });
      const todoTitle = createElement(
        'span',
        { class: 'todo-title' },
        todo.title,
      );
      const todoDueDate = createElement(
        'span',
        { class: 'todo-due-date' },
        `Due Date ${todo.dueDate}`,
      );
      const todoPriority = createElement(
        'span',
        { class: 'todo-priority' },
        `Priority ${todo.priority}`,
      );
      const menuBtn = createElement('button', {
        class: 'menu-btn',
      });
      const menu = createElement('ul', {
        class: 'todo-menu',
      });
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Events.toggleMenu(menu);
      });
      const menuIcon = createElement('img', { src: ellipsisIcon });
      const menuEditItem = createElement(
        'ul',
        {
          class: 'todo-menu-item',
        },
        'Edit',
      );
      menuEditItem.addEventListener('click', () =>
        RenderForm.editTodoForm(todoList, todo, todoCardRight, renderTodos),
      );
      const menuDeleteItem = createElement(
        'ul',
        {
          class: 'todo-menu-item',
        },
        'Delete',
      );
      menuDeleteItem.addEventListener('click', () =>
        Events.deleteTodo(todoList, currentProject, todo, renderTodos),
      );
      const todoDescription = createElement(
        'span',
        { class: 'todo-description' },
        todo.description,
      );
      menu.append(menuEditItem, menuDeleteItem);
      menuBtn.append(menuIcon, menu);
      todoContentTop.append(todoTitle, todoDueDate, todoPriority, menuBtn);
      todoContentBottom.appendChild(todoDescription);
      todoCardLeft.appendChild(todoCheckBtn);
      todoCardRight.append(todoContentTop, todoContentBottom);
      todoCard.append(todoCardLeft, todoCardRight);
      mainContent.appendChild(todoCard);
    });
  };

  const renderApp = () => {
    renderProjects();
    renderTodos();
  };

  return { renderProjects, renderTodos, renderApp };
};
