document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Проверка на демо-режим, если ID формы еще не подставлен
    if (form.action.includes('YOUR_FORM_ID')) {
      statusBox.className = 'form-status success';
      statusBox.textContent = 'Демо-режим: форма работает! Замените YOUR_FORM_ID в index.html на ваш ID из Formspree.';
      form.reset();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    statusBox.className = 'form-status';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        statusBox.className = 'form-status success';
        statusBox.textContent = 'Спасибо! Ваше сообщение успешно отправлено.';
        form.reset();
      } else {
        throw new Error('Ошибка ответа сервера');
      }
    } catch (err) {
      statusBox.className = 'form-status error';
      statusBox.textContent = 'Не удалось отправить сообщение. Попробуйте написать в Telegram или на Email.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить сообщение';
    }
  });
});
