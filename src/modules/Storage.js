export const Storage = (() => {
  const saveProjects = (todoList) => {
    const projects = todoList.getProjects();
    localStorage.setItem('projects', JSON.stringify(projects));
  };

  const getProjects = (Project, Todo) => {
    const savedProjects = JSON.parse(localStorage.getItem('projects'));
    const projectArray = savedProjects
      ? savedProjects.map((project) => {
          const newProject = new Project(project.title, project.id);
          project.todos.forEach((todo) =>
            newProject.addTodo(
              new Todo(
                todo.title,
                todo.description,
                todo.dueDate,
                todo.priority,
              ),
            ),
          );
          return newProject;
        })
      : [];
    return projectArray;
  };
  return { saveProjects, getProjects };
})();
