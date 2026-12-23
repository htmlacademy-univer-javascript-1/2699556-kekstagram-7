import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

const createPicture = (photo) => {
  const { url, description, likes, comments } = photo;
  const pictureElement = pictureTemplate.cloneNode(true);

  const imageElement = pictureElement.querySelector('.picture__img');
  imageElement.src = url;
  imageElement.alt = description;

  pictureElement.querySelector('.picture__likes').textContent = likes;
  pictureElement.querySelector('.picture__comments').textContent = comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderPictures = (photos) => {
  picturesContainer.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    fragment.append(createPicture(photo));
  });
  picturesContainer.append(fragment);
};

export { renderPictures };
