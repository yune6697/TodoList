export const Events = (() => {
  const renderProject = (todoList, project, renderApp) => {
    const currentProject = todoList.getCurrentProject();
    if (project === currentProject) return;
    todoList.setCurrentProject(project);
    renderApp();
  };

  const toggleMenu = (menu) => {
    const openedMenus = document.querySelectorAll('.menu');
    if (!menu.style.display || menu.style.display === 'none') {
      if (openedMenus)
        openedMenus.forEach(
          (openedMenu) => (openedMenu.style.display = 'none'),
        );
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
