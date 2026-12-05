import { createElement } from './createElement.js';
import calenderIcon from '../icons/calendar-days-solid-full.svg';
import ellipsisIcon from '../icons/ellipsis-solid-full.svg';

export const Render = (todoList) => {
  const projects = todoList.getProjects();

  const renderProjects = () => {
    console.log(projects);

    const projectList = document.querySelector('.project-list');
    const currentProject = todoList.getCurrentProject();
    projectList.textContent = '';
    projects.forEach((project) => {
      const projectLi = createElement('li', {
        class: 'project-item',
      });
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
      const menuIcon = createElement('img', { src: ellipsisIcon });
      const menuEditItem = createElement(
        'ul',
        {
          class: 'project-menu-item',
        },
        'Edit',
      );
      const menuDeleteItem = createElement(
        'ul',
        {
          class: 'project-menu-item',
        },
        'Delete',
      );
      menu.append(menuEditItem, menuDeleteItem);
      menuBtn.appendChild(menuIcon, menu);
      projectLi.append(projectSpan, menuBtn);
      projectList.appendChild(projectLi);
    });
  };

  return { renderProjects };
};
