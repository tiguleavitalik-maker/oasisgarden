const form = document.getElementById('bookingForm');
const message = document.getElementById('formMessage');

const dateInput = form.elements.date;
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    message.textContent = 'Пожалуйста, заполните форму корректно.';
    message.className = 'form-message error';
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const booking = {
    name: formData.get('name').toString().trim(),
    phone: formData.get('phone').toString().trim(),
    date: formData.get('date').toString(),
    time: formData.get('time').toString(),
    guests: Number(formData.get('guests')),
    note: formData.get('note').toString().trim(),
    createdAt: new Date().toISOString(),
  };

  const key = 'oasis-garden-bookings';
  const currentBookings = JSON.parse(localStorage.getItem(key) || '[]');
  currentBookings.push(booking);
  localStorage.setItem(key, JSON.stringify(currentBookings));

  message.textContent = `Спасибо, ${booking.name}! Бронь на ${booking.date} в ${booking.time} подтверждена.`;
  message.className = 'form-message success';
  form.reset();
  form.elements.guests.value = 2;
  dateInput.min = today;
});
