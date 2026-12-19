// js/main.js
import { getData } from './api.js';
import { renderPictures } from './render-pictures.js';
import { initFilters } from './filters.js';
import './upload-form.js';
import './image-editor.js';

const showDataError = () => {
  const errorBlock = document.createElement('div');
  errorBlock.classList.add('data-error');
  errorBlock.textContent = 'Не удалось загрузить изображения. Попробуйте позже.';
  // Добавляем какой-нибудь стиль, чтобы он был заметным
  errorBlock.style.cssText = 'position: fixed; top: 10px; left: 50%; transform: translateX(-50%); background: red; color: white; padding: 10px; z-index: 1000;';
  document.body.append(errorBlock);
};

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(() => {
    showDataError(); // Показываем блок .data-error
  });
