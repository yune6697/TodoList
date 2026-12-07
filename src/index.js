import './styles/styles.css';
import { TodoList } from './modules/TodoList.js';
import { Project } from './modules/Project.js';
import { Todo } from './modules/Todo.js';
import { Render } from './modules/Render.js';
import { Events } from './modules/Events.js';

const todoList = new TodoList();
const defaultProject = new Project('My Day', 'default');
todoList.addProject(defaultProject);
todoList.setCurrentProject(defaultProject);
const render = Render(todoList);
render.renderProjects();
render.renderTodos();
Events.addProject(todoList, Project, render);
Events.addTodo(todoList, Todo, render);
