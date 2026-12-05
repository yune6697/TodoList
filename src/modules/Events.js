export const Events = (() => {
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

  const editProject = (titleInput, project, renderProjects) => {
    project.editProject(titleInput.value);
    renderProjects();
  };

  return {
    renderProject,
    toggleMenu,
    editProject,
  };
})();
