import { createElement } from './createElement.js';
import { Events } from './Events.js';

export const RenderForm = (() => {
  const editProjectForm = (project, projectLi, event, renderProjects) => {
    projectLi.textContent = '';
    projectLi.removeEventListener('click', event);
    const form = createElement('form', { class: 'edit-project-form' });
    const inputFieldset = createElement('fieldset', {
      class: 'input-fieldset',
    });
    const titleLabel = createElement(
      'label',
      { for: 'edit-project-title', class: 'hidden' },
      'Name: *',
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
      Events.editProject(titleInput, project, renderProjects);
    });
    inputFieldset.append(titleLabel, titleInput);
    form.append(inputFieldset, editProjectBtn);
    projectLi.appendChild(form);
  };
  return {
    editProjectForm,
  };
})();
