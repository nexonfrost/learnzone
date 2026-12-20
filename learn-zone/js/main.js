// Kalkulator Hukum Ohm
const volt = document.getElementById('volt');
const ohm = document.getElementById('ohm');
function hitung() {
  const v = Number(volt.value), r = Number(ohm.value);
  const i = v / r;
  document.getElementById('voltOut').textContent = v;
  document.getElementById('ohmOut').textContent = r;
  document.getElementById('amp').textContent = i.toFixed(2) + ' A';
  document.getElementById('watt').textContent = 'Daya P = ' + (v * i).toFixed(1) + ' W';
}
volt.addEventListener('input', hitung);
ohm.addEventListener('input', hitung);
hitung();

// Tab resume materi
const tabs = [...document.querySelectorAll('[role=tab]')];
function pilih(tab) {
  tabs.forEach(t => {
    const aktif = t === tab;
    t.setAttribute('aria-selected', aktif);
    t.tabIndex = aktif ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !aktif;
  });
  tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pilih(t));
  t.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') pilih(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') pilih(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

// Menu di layar kecil
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const buka = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', buka);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
});

// Bagian muncul halus saat di-scroll (dimatikan jika pengguna memilih mengurangi gerakan)
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!kurangiGerak && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('anim');
  const pengamat = new IntersectionObserver((daftar) => {
    daftar.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); pengamat.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.block').forEach(el => pengamat.observe(el));
}
