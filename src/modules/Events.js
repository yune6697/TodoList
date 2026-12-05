export const Events = (() => {
  const renderProject = (todoList, project, renderApp) => {
    const currentProject = todoList.getCurrentProject();
    if (project === currentProject) return;
    todoList.setCurrentProject(project);
    renderApp();
  };

  return {
    renderProject,
  };
})();
