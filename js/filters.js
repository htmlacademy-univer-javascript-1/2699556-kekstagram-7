import { renderPictures } from './render-pictures.js';
import { debounce, shuffleArray } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';
const FILTER_DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filtersFormElement = document.querySelector('.img-filters__form');
const filterButtonElements = filtersFormElement.querySelectorAll('.img-filters__button');

let currentPhotos = [];
let discussedPhotos = [];

const applyFilter = (filterId) => {
  let filteredPhotos = [];

  switch (filterId) {
    case 'filter-random':
      filteredPhotos = shuffleArray([...currentPhotos]).slice(0, RANDOM_PHOTOS_COUNT);
      break;
    case 'filter-discussed':
      filteredPhotos = discussedPhotos;
      break;
    case 'filter-default':
    default:
      filteredPhotos = currentPhotos;
      break;
  }

  renderPictures(filteredPhotos);
};

const debouncedApplyFilter = debounce(applyFilter, FILTER_DEBOUNCE_DELAY);

const onFilterClick = (evt) => {
  const targetButtonElement = evt.target.closest('.img-filters__button');

  if (!targetButtonElement) {
    return;
  }

  if (targetButtonElement.classList.contains(ACTIVE_CLASS)) {
    return;
  }

  filterButtonElements.forEach((filterButtonElement) => filterButtonElement.classList.remove(ACTIVE_CLASS));
  targetButtonElement.classList.add(ACTIVE_CLASS);

  debouncedApplyFilter(targetButtonElement.id);
};

const initFilters = (photos) => {
  currentPhotos = photos;
  discussedPhotos = [...photos].sort(
    (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length
  );

  filtersContainer.classList.remove('img-filters--inactive');
  filtersFormElement.addEventListener('click', onFilterClick);
};

export { initFilters };
