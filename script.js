const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.gallery-grid figure').forEach(item => {
      item.classList.toggle('hidden', category !== 'all' && item.dataset.category !== category);
    });
  });
});

// Los enlaces de servicio preseleccionan una opción en la solicitud de cita.
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const service = link.dataset.service;
    const select = document.querySelector('#service');
    const match = [...select.options].find(option => option.text.toLowerCase().includes(service.toLowerCase()));
    if (match) select.value = match.value;
    else if (service === 'Uñas') select.value = 'Manicura rusa';
    else if (service === 'Pestañas') select.value = 'Aplicación de pestañas';
    else if (service === 'Cejas') select.value = 'Diseño de cejas';
  });
});

document.querySelector('#date').min = new Date().toISOString().split('T')[0];
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const service = form.get('service');
  const date = form.get('date') || 'Por definir';
  const notes = form.get('notes').trim() || 'Sin comentarios adicionales';
  const message = `Hola Rowsan Studio, me gustaría solicitar una cita.%0A%0ANombre: ${encodeURIComponent(name)}%0AServicio: ${encodeURIComponent(service)}%0AFecha preferida: ${encodeURIComponent(date)}%0AComentarios: ${encodeURIComponent(notes)}%0A%0A¿Me pueden confirmar disponibilidad y precio?`;
  window.open(`https://wa.me/528442971676?text=${message}`, '_blank', 'noopener,noreferrer');
});