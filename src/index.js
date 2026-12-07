import './styles/styles.css';
import { TodoList } from './modules/TodoList.js';
import { Project } from './modules/Project.js';
import { Todo } from './modules/Todo.js';
import { Render } from './modules/Render.js';
import { Events } from './modules/Events.js';
import { Storage } from './modules/Storage.js';

const projectsArray = Storage.getProjects(Project, Todo);
const defaultProject = new Project('My Day', 'default');
if (!projectsArray.length) projectsArray.push(defaultProject);
const todoList = new TodoList(projectsArray, projectsArray[0]);
const render = Render(todoList);
render.renderProjects();
render.renderTodos();
Events.addProject(todoList, Project, render);
Events.addTodo(todoList, Todo, render);
Events.toggleNav();
