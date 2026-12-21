const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.hidden = false;
function toggleMenu(show) {
  nav.classList.toggle('open', show);
  menu.setAttribute('aria-expanded', String(show));
}
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) toggleMenu(false);
});

const images = [...document.querySelectorAll('.photos img')];
const dialog = document.querySelector('dialog');
const photo = dialog.querySelector('img');
let current = 0;
function showImage(index) {
  current = (index + images.length) % images.length;
  photo.src = images[current].src;
  photo.alt = images[current].alt;
  dialog.querySelector('span').textContent = (current + 1) + ' / ' + images.length + '  ·  ' + photo.alt;
}
if (dialog.showModal) {
  images.forEach((img, i) => img.parentElement.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    showImage(i);
    dialog.showModal();
  }));
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.previous').onclick = () => showImage(current - 1);
  dialog.querySelector('.next').onclick = () => showImage(current + 1);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') showImage(current - 1);
    if (e.key === 'ArrowRight') showImage(current + 1);
  });
  let start;
  photo.addEventListener('touchstart', e => { start = e.touches[0].clientX; }, {passive: true});
  photo.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - start;
    if (Math.abs(diff) > 55) showImage(current - Math.sign(diff));
  });
}
