// js/big-picture.js

import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const totalCommentsElement = bigPictureElement.querySelector('.social__comment-total-count');
const shownCommentsElement = bigPictureElement.querySelector('.social__comment-shown-count');

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const commentItemElement = document.createElement('li');
  commentItemElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentItemElement.append(avatarElement, textElement);
  return commentItemElement;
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

  if (shownCommentsElement) {
    shownCommentsElement.textContent = shownCommentsCount;
  }

  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

const prepareComments = (comments) => {
  currentComments = comments;
  shownCommentsCount = 0;
  socialCommentsElement.innerHTML = '';

  if (totalCommentsElement) {
    totalCommentsElement.textContent = comments.length;
  }

  commentsLoaderElement.classList.remove('hidden');

  if (comments.length <= COMMENTS_PER_PORTION) {
    commentsLoaderElement.classList.add('hidden');
  }
};

const fillBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImageElement.src = url;
  bigPictureImageElement.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;

  prepareComments(comments);
  renderNextCommentsPortion();
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCommentsLoaderClick = () => {
  renderNextCommentsPortion();
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', closeBigPicture);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
}

const openBigPicture = (photo) => {
  fillBigPicture(photo);
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', closeBigPicture);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
