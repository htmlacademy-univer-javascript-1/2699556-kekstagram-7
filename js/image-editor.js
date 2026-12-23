const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const SCALE_DIVIDER = 100;
const INITIAL_EFFECT_LEVEL = 100;

const EFFECTS = {
  none: { min: 0, max: 100, step: 1, filter: '', unit: '' },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' },
};

const imgUploadPreview = document.querySelector('.img-upload__preview img');
const scaleControlValue = document.querySelector('.scale__control--value');
const scaleControlSmaller = document.querySelector('.scale__control--smaller');
const scaleControlBigger = document.querySelector('.scale__control--bigger');
const effectsList = document.querySelector('.effects__list');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');

let currentScale = DEFAULT_SCALE;
let currentEffect = 'none';

const updateScale = () => {
  scaleControlValue.value = `${currentScale}%`;
  imgUploadPreview.style.transform = `scale(${currentScale / SCALE_DIVIDER})`;
};

const updateEffectLevel = (value) => {
  const effect = EFFECTS[currentEffect];
  effectLevelValue.value = value;
  imgUploadPreview.style.filter = currentEffect === 'none'
    ? ''
    : `${effect.filter}(${value}${effect.unit})`;
};

const resetScale = () => {
  currentScale = DEFAULT_SCALE;
  updateScale();
};

const resetEffects = () => {
  currentEffect = 'none';
  const noneRadio = effectsList.querySelector('#effect-none');
  if (noneRadio) {
    noneRadio.checked = true;
  }

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: EFFECTS.none.min,
      max: EFFECTS.none.max,
    },
    step: EFFECTS.none.step,
    start: EFFECTS.none.max,
  });

  effectLevelContainer.classList.add('hidden');
  imgUploadPreview.style.filter = '';
  effectLevelValue.value = '';
};

const resetEditor = () => {
  resetScale();
  resetEffects();
};

scaleControlSmaller.addEventListener('click', () => {
  if (currentScale > MIN_SCALE) {
    currentScale -= SCALE_STEP;
    updateScale();
  }
});

scaleControlBigger.addEventListener('click', () => {
  if (currentScale < MAX_SCALE) {
    currentScale += SCALE_STEP;
    updateScale();
  }
});

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100,
  },
  start: INITIAL_EFFECT_LEVEL,
  step: 1,
  connect: 'lower',
});

effectLevelSlider.noUiSlider.on('update', (values, handle) => {
  updateEffectLevel(parseFloat(values[handle]));
});

effectsList.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    currentEffect = evt.target.value;
    const effect = EFFECTS[currentEffect];

    if (currentEffect === 'none') {
      effectLevelContainer.classList.add('hidden');
    } else {
      effectLevelContainer.classList.remove('hidden');
    }

    effectLevelSlider.noUiSlider.updateOptions({
      range: {
        min: effect.min,
        max: effect.max,
      },
      step: effect.step,
      start: effect.max,
    });

    updateEffectLevel(effect.max);
  }
});

effectLevelContainer.classList.add('hidden');
updateScale();

export { resetEditor };
