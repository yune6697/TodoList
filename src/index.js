import './styles/styles.css';
import { TodoList } from './modules/TodoList.js';
import { Project } from './modules/Project.js';
import { Todo } from './modules/Todo.js';
import { RenderApp } from './modules/RenderApp.js';
import { UiEvents } from './modules/UiEvents.js';
import { Storage } from './modules/Storage.js';
import { AppEvents } from './modules/AppEvents.js';

const projectsArray = Storage.getProjects(Project, Todo);
const defaultProject = new Project('My Day', 'default');
if (!projectsArray.length) projectsArray.push(defaultProject);
const todoList = new TodoList(projectsArray, projectsArray[0]);
const renderApp = RenderApp(todoList);
renderApp.renderProjects();
renderApp.renderTodos();
AppEvents.addProjectEvent(todoList, Project, renderApp.renderProjects);
AppEvents.addTodoEvent(todoList, Todo, renderApp.renderTodos);
UiEvents.toggleNav();
