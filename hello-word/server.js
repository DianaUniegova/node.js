// Уявімо функцію, яка повертає Promise (наприклад, читає дані із затримкою)
function fakeFetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;
      if (success) {
        resolve({ name: 'Олена', role: 'student' }); // успішний результат
      } else {
        reject(new Error('Не вдалося завантажити користувача')); // помилка
      }
    }, 1500);
  });
}

fakeFetchUser()
  .then((user) => {
    console.log('Отримали користувача:', user.name);
  })
  .catch((error) => {
    console.log('Помилка:', error.message);
  });

async function loadProfile() {
  console.log('1. Починаємо завантаження...');

  const user = await fakeFetchUser(); // чекаємо 1.5 сек, поки проміс виконається
  console.log('2. Користувач завантажений:', user.name);

  console.log('3. Готуємо сторінку профілю');
}

loadProfile();
console.log('0. Цей рядок виконається одразу, не чекаючи loadProfile!');