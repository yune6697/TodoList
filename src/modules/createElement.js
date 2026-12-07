import { UiEvents } from "./UiEvents.js";

export const createElement = (type, attributes, textContent) => {
  const element = document.createElement(type);
  if (attributes)
    for (const key in attributes) {
      element.setAttribute(key, attributes[key]);
    }
  if (textContent) element.textContent = textContent;
  return element;
};

export function createMenuElement(ellipsisIcon ,menuEditEvent, menuDeleteEvent) {
  const menuBtn = createElement('button', {
    class: 'menu-btn',
  });
  const menu = createElement('ul', {
    class: 'project-menu',
  });
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    UiEvents.toggleMenu(menu);
  });
  const menuIcon = createElement('img', { src: ellipsisIcon });
  const menuEditItem = createElement(
    'ul',
    {
      class: 'project-menu-item',
    },
    'Edit',
  );
  menuEditItem.addEventListener('click', () => menuEditEvent()
    
  );
  const menuDeleteItem = createElement(
    'ul',
    {
      class: 'project-menu-item',
    },
    'Delete',
  );
  menuDeleteItem.addEventListener('click', () => menuDeleteEvent()
  );
  menu.append(menuEditItem, menuDeleteItem);
  menuBtn.append(menuIcon, menu);
  return menuBtn;
}

export const createFormElements = (() => {
  const createFormLabel = (HTMLFor, labelText) => {
    const label = createElement(
      'label',
      { for: HTMLFor, class: 'hidden' },
      labelText,
    );
    return label;
  };

  const createFormInput = (
    parent,
    id,
    labelText,
    className,
    type,
    required,
    value = '',
  ) => {
    const label = createFormLabel(id, labelText);
    const input = createElement('input', {
      id,
      type,
      class: className,
      required,
      autocomplete: 'off',
      value,
    });
    parent.append(label, input);
    return input;
  };

  const createFormSelect = (
    parent,
    id,
    labelText,
    className,
    value,
    options,
  ) => {
    const label = createFormLabel(id, labelText);
    const select = createElement('select', {
      id: 'edit-todo-priority',
      type: 'select',
      class: className,
      required: 'required',
      value,
    });
    options.forEach((option) => {
      const optionElement = createElement('option', { value: option }, option);
      select.appendChild(optionElement);
    });
    parent.append(label, select);
    return select;
  };

  return { createFormInput, createFormSelect };
})();
