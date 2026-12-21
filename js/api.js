// js/api.js

const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

// Получение данных с сервера
const getData = () =>
  fetch(`${BASE_URL}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка получения данных: ${response.status}`);
      }
      return response.json();
    });

// Отправка данных на сервер
const sendData = (body) =>
  fetch(`${BASE_URL}/`, {
    method: 'POST',
    body: body,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Ошибка отправки: ${response.status}`);
    }
    // Безопасно пытаемся вернуть JSON, если он есть
    return response.json().catch(() => ({}));
  });
export { getData, sendData };
