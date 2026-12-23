// js/messages.js

import { isEscapeKey } from './util.js';

const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

let activeMessage = null;

function hideMessage() {
  if (activeMessage) {
    activeMessage.remove();
    activeMessage = null;
  }
  document.removeEventListener('keydown', onDocumentKeydown);
  document.removeEventListener('click', onDocumentClick);
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    hideMessage();
  }
}

function onDocumentClick(evt) {
  if (activeMessage && !evt.target.closest('.success__inner') && !evt.target.closest('.error__inner')) {
    hideMessage();
  }
}

const showMessage = (template) => {
  if (activeMessage) {
    activeMessage.remove();
  }

  activeMessage = template.cloneNode(true);
  activeMessage.style.zIndex = '100';
  document.body.append(activeMessage);

  const closeButton = activeMessage.querySelector('button');
  closeButton.addEventListener('click', hideMessage);

  document.addEventListener('keydown', onDocumentKeydown);

  setTimeout(() => {
    document.addEventListener('click', onDocumentClick);
  }, 0);
};

export const showSuccessMessage = () => showMessage(successTemplate);
export const showErrorMessage = () => showMessage(errorTemplate);
