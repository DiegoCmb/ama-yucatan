const CORREO = 'ama-yucatan@arboricultura.mx';

const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const abrir = (v) => { nav.classList.toggle('abierto', v); menu.setAttribute('aria-expanded', v); };
menu.addEventListener('click', () => abrir(!nav.classList.contains('abierto')));
nav.addEventListener('click', () => abrir(false));

document.querySelectorAll('.flecha').forEach((b) => b.addEventListener('click', () => {
  const tira = b.parentElement.querySelector('ul');
  tira.scrollBy({ left: b.dataset.dir * (tira.firstElementChild.offsetWidth + 10), behavior: 'smooth' });
}));

// GitHub Pages no procesa formularios: se prepara un correo con los datos.
document.querySelectorAll('form.correo').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const cuerpo = [...new FormData(f)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\r\n');
  location.href = `mailto:${CORREO}?subject=${encodeURIComponent(f.dataset.asunto)}&body=${encodeURIComponent(cuerpo)}`;
  f.querySelector('.aviso').textContent = `Falta un paso: envía el mensaje que se abrió en tu correo. Si no se abrió, escribe a ${CORREO}.`;
}));
