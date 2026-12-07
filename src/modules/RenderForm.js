import { createElement, createFormElements } from './createElement.js';
import { AppEvents } from './AppEvents.js';

export const RenderForm = (() => {
  const editProjectForm = (
    todoList,
    project,
    projectLi,
    event,
    renderProjects,
  ) => {
    projectLi.textContent = '';
    projectLi.removeEventListener('click', event);
    const form = createElement('form', { class: 'edit-project-form' });
    const inputFieldset = createElement('fieldset', {
      class: 'input-fieldset',
    });
    const titleInput = createFormElements.createFormInput(
      inputFieldset,
      'edit-project-title',
      'Name: ',
      'edit-project-title',
      'text',
      'required',
      project.title,
    );
    const editProjectBtn = createElement(
      'button',
      { class: 'form-edit-btn' },
      'Edit',
    );
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      AppEvents.editProjectEvent(
        todoList,
        titleInput.value,
        project,
        renderProjects,
      );
    });
    form.append(inputFieldset, editProjectBtn);
    projectLi.appendChild(form);
  };

  const editTodoForm = (todoList, todo, todoCardRight, renderTodos) => {
    todoCardRight.textContent = '';
    const form = createElement('form', { class: 'edit-todo-form' });
    const editFormTop = createElement('fieldset', {
      class: 'edit-form-top',
    });
    const titleInput = createFormElements.createFormInput(
      editFormTop,
      'edit-todo-title',
      'Name: ',
      'edit-todo-input',
      'text',
      'required',
      todo.title,
    );
    const dueDateInput = createFormElements.createFormInput(
      editFormTop,
      'edit-todo-date',
      'Due Date: ',
      'edit-todo-input',
      'date',
      'required',
      todo.dueDate,
    );
    const prioritySelect = createFormElements.createFormSelect(
      editFormTop,
      'edit-todo-priority',
      'Priority: ',
      'edit-todo-input',
      todo.priority,
      ['Low', 'High'],
    );
    const editFormBottom = createElement('fieldset', {
      class: 'edit-form-bottom',
    });
    const descriptionInput = createFormElements.createFormInput(
      editFormBottom,
      'edit-todo-description',
      'Description(Optional): ',
      'edit-todo-input',
      'text',
      'false',
      todo.description,
    );
    const editTodoBtn = createElement(
      'button',
      { class: 'form-edit-btn' },
      'Edit',
    );
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      AppEvents.editTodoEvent(
        todoList,
        todo,
        titleInput.value,
        dueDateInput.value,
        prioritySelect.value,
        descriptionInput.value,
        renderTodos,
      );
    });
    editFormTop.append(editTodoBtn);
    form.append(editFormTop, editFormBottom);
    todoCardRight.appendChild(form);
  };

  return {
    editProjectForm,
    editTodoForm,
  };
})();
