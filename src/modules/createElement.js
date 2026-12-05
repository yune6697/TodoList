export const createElement = (type, attributes, textContent) => {
  const element = document.createElement(type);
  if (attributes)
    for (const key in attributes) {
      element.setAttribute(key, attributes[key]);
    }
  if (textContent) element.textContent = textContent;
  return element;
};
