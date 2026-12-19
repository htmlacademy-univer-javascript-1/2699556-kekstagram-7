// js/big-picture.js

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImg = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButton = bigPictureElement.querySelector('.big-picture__cancel');

const totalCommentsElement = bigPictureElement.querySelector('.social__comment-total-count');
const shownCommentsElement = bigPictureElement.querySelector('.social__comment-shown-count');

const COMMENTS_PER_PORTION = 5;
let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const li = document.createElement('li');
  li.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = avatar;
  img.alt = name;
  img.width = 35;
  img.height = 35;

  const p = document.createElement('p');
  p.classList.add('social__text');
  p.textContent = message;

  li.append(img, p);
  return li;
};

const renderNextCommentsPortion = () => {
  const fragment = document.createDocumentFragment();
  const nextPortion = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION
  );

  nextPortion.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialCommentsElement.append(fragment);
  shownCommentsCount += nextPortion.length;

  // Обновляем счетчик показанных комментариев (если элемент есть в HTML)
  if (shownCommentsElement) {
    shownCommentsElement.textContent = shownCommentsCount;
  } else {
    // Фолбэк, если разметка старая
    bigPictureElement.querySelector('.social__comment-count').firstChild.textContent = `${shownCommentsCount} из `;
  }

  // Скрываем кнопку, если показали все
  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

const onCommentsLoaderClick = () => {
  renderNextCommentsPortion();
};

commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);

const fillBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImg.src = url;
  bigPictureImg.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;

  currentComments = comments;
  shownCommentsCount = 0;
  socialCommentsElement.innerHTML = '';

  // Записываем общее количество комментариев
  if (totalCommentsElement) {
    totalCommentsElement.textContent = comments.length;
  } else {
    // Фолбэк для старой разметки
    bigPictureElement.querySelector('.comments-count').textContent = comments.length;
  }

  commentsLoaderElement.classList.remove('hidden');

  if (comments.length <= COMMENTS_PER_PORTION) {
    commentsLoaderElement.classList.add('hidden');
  }

  renderNextCommentsPortion();
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

const openBigPicture = (photo) => {
  fillBigPicture(photo);
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

cancelButton.addEventListener('click', closeBigPicture);

export { openBigPicture };
