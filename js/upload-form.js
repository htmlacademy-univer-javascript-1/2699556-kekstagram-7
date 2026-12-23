// js/upload-form.js

import { isEscapeKey } from './util.js';
import { resetEditor } from './image-editor.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAG_SEPARATOR = ' ';
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const uploadCancelElement = uploadFormElement.querySelector('.img-upload__cancel');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const imgUploadPreviewElement = document.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
});

const getHashtags = (value) => value.toLowerCase().split(HASHTAG_SEPARATOR).filter((tag) => tag !== '');

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateHashtagsFormat = (value) =>
  getHashtags(value).every((tag) => HASHTAG_REGEXP.test(tag) && tag.length <= MAX_HASHTAG_LENGTH);

const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);
  return hashtags.every((tag, index) => hashtags.indexOf(tag) === index);
};

const validateDescription = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(hashtagsInputElement, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
pristine.addValidator(hashtagsInputElement, validateHashtagsFormat, 'Неверный формат хэш-тега');
pristine.addValidator(hashtagsInputElement, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
pristine.addValidator(descriptionInputElement, validateDescription, 'Комментарий не может быть длиннее 140 символов');

const resetPreview = () => {
  if (imgUploadPreviewElement.src.startsWith('blob:')) {
    URL.revokeObjectURL(imgUploadPreviewElement.src);
  }
  imgUploadPreviewElement.src = DEFAULT_PREVIEW_SRC;
  effectPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

const resetFormState = () => {
  uploadInputElement.value = '';
  uploadFormElement.reset();
  resetEditor();
  pristine.reset();
  resetPreview();
};

function closeUploadForm() {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetFormState();
  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown(evt) {
  if (
    isEscapeKey(evt)
    && document.activeElement !== hashtagsInputElement
    && document.activeElement !== descriptionInputElement
  ) {
    const hasActiveMessage = document.querySelector('.error') || document.querySelector('.success');
    if (!hasActiveMessage) {
      evt.preventDefault();
      closeUploadForm();
    }
  }
}

const openUploadForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onFileInputChange = () => {
  const file = uploadInputElement.files[0];
  if (file) {
    const blobUrl = URL.createObjectURL(file);
    imgUploadPreviewElement.src = blobUrl;
    effectPreviewElements.forEach((previewElement) => {
      previewElement.style.backgroundImage = `url('${blobUrl}')`;
    });
  }
};

uploadInputElement.addEventListener('change', () => {
  onFileInputChange();
  openUploadForm();
});

uploadCancelElement.addEventListener('click', closeUploadForm);

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = 'Отправляю...';
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = 'Опубликовать';
};

uploadFormElement.addEventListener('submit', (evt) => {
  evt.preventDefault();

  const isValid = pristine.validate();

  if (isValid) {
    blockSubmitButton();
    const formData = new FormData(uploadFormElement);

    sendData(formData)
      .then(() => {
        closeUploadForm();
        showSuccessMessage();
      })
      .catch(() => {
        showErrorMessage();
      })
      .finally(() => {
        unblockSubmitButton();
      });
  }
});
