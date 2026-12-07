import { createElement } from './createElement.js';
import { Events } from './Events.js';

export const RenderForm = (() => {
  const editProjectForm = (todoList, project, projectLi, event, renderProjects) => {
    projectLi.textContent = '';
    projectLi.removeEventListener('click', event);
    const form = createElement('form', { class: 'edit-project-form' });
    const inputFieldset = createElement('fieldset', {
      class: 'input-fieldset',
    });
    const titleLabel = createElement(
      'label',
      { for: 'edit-project-title', class: 'hidden' },
      'Name: ',
    );
    const titleInput = createElement('input', {
      id: 'edit-project-title',
      class: 'edit-project-title',
      required: 'required',
      autocomplete: 'off',
      value: project.title,
    });
    const editProjectBtn = createElement(
      'button',
      { class: 'form-edit-btn' },
      'Edit',
    );
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      Events.editProject(todoList, titleInput, project, renderProjects);
    });
    inputFieldset.append(titleLabel, titleInput);
    form.append(inputFieldset, editProjectBtn);
    projectLi.appendChild(form);
  };

  const editTodoForm = (todoList, todo, todoCardRight, renderTodos) => {
    todoCardRight.textContent = '';
    const form = createElement('form', { class: 'edit-todo-form' });
    const editFormTop = createElement('fieldset', {
      class: 'edit-form-top',
    });
    const titleLabel = createElement(
      'label',
      { for: 'edit-todo-title', class: 'hidden' },
      'Name: ',
    );
    const titleInput = createElement('input', {
      id: 'edit-todo-title',
      class: 'edit-todo-input',
      required: 'required',
      autocomplete: 'off',
      value: todo.title,
    });
    const dueDateLabel = createElement(
      'label',
      { for: 'edit-todo-title', class: 'hidden' },
      'Name: ',
    );
    const dueDateInput = createElement('input', {
      type: 'date',
      id: 'edit-todo-date',
      class: 'edit-todo-input',
      required: 'required',
      autocomplete: 'off',
      value: todo.dueDate,
    });
    const priorityLabel = createElement(
      'label',
      { for: 'edit-todo-priority', class: 'hidden' },
      'Name: ',
    );
    const prioritySelect = createElement('select', {
      id: 'edit-todo-priority',
      class: 'edit-todo-input',
      required: 'required',
      autocomplete: 'off',
      value: todo.priority,
    });
    const priorityOptionLow = createElement(
      'option',
      {
        value: 'Low',
      },
      'Low',
    );
    const priorityOptionHigh = createElement(
      'option',
      {
        value: 'High',
      },
      'High',
    );
    const editFormBottom = createElement('fieldset', {
      class: 'edit-form-bottom',
    });
    const descriptionLabel = createElement(
      'label',
      { for: 'edit-todo-description', class: 'hidden' },
      'Name: ',
    );
    const descriptionInput = createElement('input', {
      id: 'edit-todo-description',
      class: 'edit-todo-input',
      autocomplete: 'off',
      value: todo.description,
    });
    const editTodoBtn = createElement(
      'button',
      { class: 'form-edit-btn' },
      'Edit',
    );
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      Events.editTodo(
        todoList,
        todo,
        titleInput,
        dueDateInput,
        prioritySelect,
        descriptionInput,
        renderTodos
      );
    });
    prioritySelect.append(priorityOptionLow, priorityOptionHigh);
    editFormTop.append(
      titleLabel,
      titleInput,
      dueDateLabel,
      dueDateInput,
      priorityLabel,
      prioritySelect,
      editTodoBtn,
    );
    editFormBottom.append(descriptionLabel, descriptionInput);
    form.append(editFormTop, editFormBottom);
    todoCardRight.appendChild(form);
  };
  return {
    editProjectForm,
    editTodoForm,
  };
})();
