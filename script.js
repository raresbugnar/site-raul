// ===== Meniu mobil =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// Dropdown „Servicii” (pe mobil se deschide la apăsare; pe desktop la hover, din CSS)
document.querySelectorAll('.nav__drop').forEach((drop) => {
  const btn = drop.querySelector('.nav__drop-btn');
  btn.addEventListener('click', () => {
    const open = drop.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
});

// ===== Anul curent în footer =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Formular ofertă (validare; trimiterea reală se conectează ulterior) =====
const form = document.getElementById('oferta');
if (form) {
  const errorEl = document.getElementById('formError');
  const successEl = document.getElementById('formSuccess');

  form.addEventListener('input', (e) => {
    e.target.classList.remove('is-invalid');
    errorEl.textContent = '';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successEl.textContent = '';

    const { nume, telefon, email } = form;
    const errors = [];

    if (!nume.value.trim()) { errors.push('numele'); nume.classList.add('is-invalid'); }
    if (!/^[+0-9 ()-]{9,}$/.test(telefon.value.trim())) { errors.push('un telefon valid'); telefon.classList.add('is-invalid'); }
    if (email.value.trim() && !/^\S+@\S+\.\S+$/.test(email.value.trim())) { errors.push('un email valid'); email.classList.add('is-invalid'); }

    if (errors.length) {
      errorEl.textContent = 'Completează ' + errors.join(', ') + '.';
      return;
    }

    // TODO: conectare la email / CRM (ex. Formspree, PHP mail, WordPress)
    form.reset();
    successEl.textContent = 'Mulțumim! Te contactăm în curând.';
  });
}

// ===== Calculator spațiu depozitare =====
const calcItems = document.getElementById('calcItems');
if (calcItems) {
  const BOXE = [
    { mp: 4.5, label: '4,5 mp', slug: 'boxa-4-5-mp' },
    { mp: 7, label: '7 mp', slug: 'boxa-7-mp' },
    { mp: 14, label: '14 mp (container întreg)', slug: 'boxa-14-mp' },
  ];
  const SPATIU_EXTRA = 1.3; // +30% pentru acces și stivuire
  const totalEl = document.getElementById('calcTotal');
  const boxEl = document.getElementById('calcBox');
  const linkEl = document.getElementById('calcLink');
  const items = [...calcItems.querySelectorAll('.calc__item')];

  const update = () => {
    let total = 0;
    items.forEach((item) => {
      const input = item.querySelector('input');
      const n = Math.max(0, parseInt(input.value, 10) || 0);
      input.value = n;
      item.classList.toggle('is-active', n > 0);
      total += n * parseFloat(item.dataset.mp);
    });
    total = Math.ceil(total * SPATIU_EXTRA * 10) / 10;
    totalEl.textContent = total.toFixed(1).replace('.', ',');

    if (total === 0) {
      boxEl.textContent = 'Adaugă obiecte din listă';
      linkEl.hidden = true;
      return;
    }
    const box = BOXE.find((b) => b.mp >= total);
    if (box) {
      boxEl.textContent = `Boxa de ${box.label}`;
      linkEl.href = `${box.slug}.html`;
      linkEl.textContent = `Vezi boxa de ${box.label}`;
    } else {
      const n = Math.ceil(total / 14);
      boxEl.textContent = `${n} containere întregi sau o combinație`;
      linkEl.href = 'contact.html#oferta';
      linkEl.textContent = 'Cere o ofertă personalizată';
    }
    linkEl.hidden = false;
  };

  items.forEach((item) => {
    const input = item.querySelector('input');
    const [minus, plus] = item.querySelectorAll('button');
    minus.addEventListener('click', () => { input.value = Math.max(0, (+input.value || 0) - 1); update(); });
    plus.addEventListener('click', () => { input.value = (+input.value || 0) + 1; update(); });
    input.addEventListener('input', update);
  });

  document.getElementById('calcReset').addEventListener('click', () => {
    items.forEach((item) => { item.querySelector('input').value = 0; });
    update();
  });
}
