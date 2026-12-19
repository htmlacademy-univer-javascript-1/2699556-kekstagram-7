// js/messages.js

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
  if (evt.key === 'Escape') {
    evt.preventDefault();
    hideMessage();
  }
}

function onDocumentClick(evt) {
  // Закрываем только если клик был ВНЕ окна сообщения
  if (activeMessage && !evt.target.closest('.success__inner') && !evt.target.closest('.error__inner')) {
    hideMessage();
  }
}

const showMessage = (template) => {
  if (activeMessage) {
    activeMessage.remove();
  }

  activeMessage = template.cloneNode(true);
  document.body.append(activeMessage);

  const closeBtn = activeMessage.querySelector('button');
  closeBtn.addEventListener('click', hideMessage);

  document.addEventListener('keydown', onDocumentKeydown);

  // Задержка, чтобы клик по кнопке "Опубликовать" не закрыл сообщение сразу
  setTimeout(() => {
    document.addEventListener('click', onDocumentClick);
  }, 0);
};

export const showSuccessMessage = () => showMessage(successTemplate);
export const showErrorMessage = () => showMessage(errorTemplate);
