export class TodoList {
  constructor(projects, currentProject) {
    this.projects = projects;
    this.currentProject = currentProject;
  }

  getProjects = () => this.projects;

  addProject = (project) => this.projects.push(project);

  deleteProject = (id) => {
    const index = this.projects.findIndex((project) => project.id === id);
    this.projects.splice(index, 1);
  };

  getCurrentProject = () => this.currentProject;

  setCurrentProject = (project) => (this.currentProject = project);
}
