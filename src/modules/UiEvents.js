export const UiEvents = (() => {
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

  return {
    renderProject,
    toggleMenu,
    toggleNav,
  };
})();
