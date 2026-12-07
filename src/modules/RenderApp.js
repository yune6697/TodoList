import { createElement, createMenuElement } from './createElement.js';
import { UiEvents } from './UiEvents.js';
import { RenderForm } from './RenderForm.js';
import calenderIcon from '../icons/calendar-days-solid-full.svg';
import ellipsisIcon from '../icons/ellipsis-solid-full.svg';
import { AppEvents } from './AppEvents.js';

export const RenderApp = (todoList) => {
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
        UiEvents.renderProject(todoList, project, renderApp);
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
      const menuBtn = createMenuElement(
        ellipsisIcon,
        () =>
          RenderForm.editProjectForm(
            todoList,
            project,
            projectLi,
            projectLiEvent,
            renderProjects,
          ),
        () => AppEvents.deleteProjectEvent(todoList, project, renderProjects),
      );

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
        AppEvents.deleteTodoEvent(todoList, currentProject, todo, renderTodos),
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
      const menuBtn = createMenuElement(
        ellipsisIcon,
        () =>
          RenderForm.editTodoForm(todoList, todo, todoCardRight, renderTodos),
        () =>
          AppEvents.deleteTodoEvent(
            todoList,
            currentProject,
            todo,
            renderTodos,
          ),
      );
      const todoDescription = createElement(
        'span',
        { class: 'todo-description' },
        todo.description,
      );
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
