// スマートフォン用メニューの開閉
const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

document.documentElement.classList.add('js');

function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('.menu-label').textContent = open ? '閉じる' : 'メニュー';
  nav.classList.toggle('is-open', open);
}

button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); button.focus(); }
});
