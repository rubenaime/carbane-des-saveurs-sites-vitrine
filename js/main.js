/* ===== La Cabane des Saveurs - JS ===== */

const DISHES = [
  {
    id: 1,
    name: "Poulet Braisé",
    img: "images/plat-1.jpg",
    tag: "Spécialité",
    short: "Poulet mariné aux épices, grillé au charbon, servi avec attiéké.",
    desc: "Notre poulet braisé signature : mariné pendant 12 heures dans un mélange d'épices maison, puis grillé lentement au charbon de bois pour une chair tendre et fumée. Servi avec attiéké frais, oignons marinés et piment selon votre goût.",
    ingredients: ["Poulet fermier", "Attiéké frais", "Oignons marinés", "Piment", "Épices maison", "Citron"],
    allergens: "Aucun allergène majeur"
  },
  {
    id: 2,
    name: "Burger Maison",
    img: "images/plat-burger.jpg",
    tag: "Fast-food",
    short: "Steak haché, cheddar fondu, bacon croustillant, sauce maison.",
    desc: "Un burger généreux composé d'un steak haché de bœuf, de cheddar fondu, de bacon croustillant et de notre sauce maison secrète, dans un pain brioché toasté. Accompagné de frites maison.",
    ingredients: ["Pain brioché", "Steak de bœuf", "Cheddar", "Bacon", "Salade", "Tomate", "Sauce maison", "Frites"],
    allergens: "Gluten, lait, œuf"
  },
  {
    id: 3,
    name: "Riz Jollof",
    img: "images/plat-africain-1.jpg",
    tag: "Africain",
    short: "Riz parfumé à la tomate et aux épices, plantain frit.",
    desc: "Le grand classique ouest-africain : riz long grain cuit dans une sauce tomate riche, poivrons et épices, accompagné de plantain mûr frit et de poulet. Un plat réconfortant et coloré.",
    ingredients: ["Riz long grain", "Tomate", "Poivron", "Oignon", "Plantain", "Épices", "Poulet"],
    allergens: "Aucun allergène majeur"
  },
  {
    id: 4,
    name: "Sauce Arachide",
    img: "images/plat-africain-2.jpg",
    tag: "Africain",
    short: "Viande tendre mijotée dans une sauce onctueuse à l'arachide.",
    desc: "Viande de bœuf mijotée lentement dans une sauce crémeuse à base d'arachide grillée, tomate et épices. Servie avec du riz blanc ou du foufou selon votre choix.",
    ingredients: ["Bœuf", "Pâte d'arachide", "Tomate", "Oignon", "Ail", "Gingembre", "Riz / Foufou"],
    allergens: "Arachide"
  },
  {
    id: 5,
    name: "Poulet Frit",
    img: "images/plat-frit-poulet.jpg",
    tag: "Fast-food",
    short: "Morceaux de poulet panés croustillants, frites maison.",
    desc: "Morceaux de poulet marinés, enrobés d'une panure croustillante et frits à la perfection. Servis avec frites maison et sauce au choix. Le régal des petits et des grands.",
    ingredients: ["Poulet", "Farine", "Épices", "Frites", "Sauce au choix"],
    allergens: "Gluten"
  },
  {
    id: 6,
    name: "Glace Artisanale",
    img: "images/plat-glace.jpg",
    tag: "Dessert",
    short: "Glace crémeuse aux parfums variés, topping au choix.",
    desc: "Glace artisanale préparée sur place, onctueuse et rafraîchissante, déclinée en plusieurs parfums (vanille, chocolat, fraise, mangue). Accompagnée de topping au choix pour une touche gourmande.",
    ingredients: ["Lait", "Crème", "Sucre", "Parfums naturels", "Topping"],
    allergens: "Lait"
  },
  {
    id: 7,
    name: "Shawarma",
    img: "images/plat-sharwama.jpg",
    tag: "Street-food",
    short: "Viande marinée, légumes frais, sauce blanche dans galette.",
    desc: "Shawarma généreux : viande marinée et grillée à la broche, légumes frais croquants et sauce blanche onctueuse, le tout enroulé dans une galette chaude. Idéal sur le pouce ou en repas.",
    ingredients: ["Galette", "Viande marinée", "Chou", "Tomate", "Oignon", "Sauce blanche", "Frites"],
    allergens: "Gluten, lait"
  }
];

window.DISHES = DISHES;

// ---------- Render menu grid (menu.html) ----------
function initMenuGrid() {
  const grid = $('#menuGrid');
  if (!grid) return;
  grid.innerHTML = DISHES.map(d => `
    <div class="event-card" data-dish="${d.id}" style="cursor:pointer">
      <img src="${d.img}" alt="${d.name}" loading="lazy">
      <div class="ec-overlay">
        <h4>${d.name}</h4>
        <p>${d.tag} · ${d.short}</p>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.event-card').forEach(card => {
    const id = parseInt(card.dataset.dish);
    const dish = DISHES.find(x => x.id === id);
    card.addEventListener('click', () => openDishModal(dish));
  });
}
// ---------- Helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Header scroll + mobile nav ----------
function initHeader() {
  const header = $('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('.nav-toggle');
  const links = $('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // active link
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
}

// ---------- Reveal on scroll ----------
function initReveal() {
  const els = $$('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

// ---------- Carousel 3D ----------
let carouselState = { index: 0, timer: null, paused: false };

function initCarousel() {
  const track = $('.carousel-track');
  if (!track) return;
  // Build cards from DISHES
  track.innerHTML = DISHES.map((d, i) => `
    <div class="carousel-card" data-index="${i}">
      <span class="card-tag">${d.tag}</span>
      <img src="${d.img}" alt="${d.name}" loading="lazy">
      <div class="card-body">
        <h4>${d.name}</h4>
        <p>${d.short}</p>
      </div>
    </div>
  `).join('');

  const cards = $$('.carousel-card', track);
  const n = cards.length;
  const radius = 360;
  const angle = 360 / n;

  cards.forEach((card, i) => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.style.transform = `rotateY(${i * angle}deg) translateZ(${radius}px)`;
    card.addEventListener('click', () => {
      if (i === carouselState.index) openDishModal(DISHES[i]);
      else { carouselState.index = i; updateCarousel(); }
    });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } });
  });

  updateCarousel();

  const prevBtn = $('.carousel-prev');
  const nextBtn = $('.carousel-next');
  if (prevBtn) prevBtn.addEventListener('click', () => { carouselState.index = (carouselState.index - 1 + n) % n; updateCarousel(); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { carouselState.index = (carouselState.index + 1) % n; updateCarousel(); resetAuto(); });

  const wrap = $('.carousel-3d');
  if (wrap) {
    wrap.addEventListener('mouseenter', () => carouselState.paused = true);
    wrap.addEventListener('mouseleave', () => carouselState.paused = false);
  }

  // auto rotate
  carouselState.timer = setInterval(() => {
    if (!carouselState.paused) {
      carouselState.index = (carouselState.index + 1) % n;
      updateCarousel();
    }
  }, 3200);
}

function updateCarousel() {
  const track = $('.carousel-track');
  if (!track) return;
  const cards = $$('.carousel-card', track);
  const n = cards.length;
  const angle = 360 / n;
  track.style.transform = `translate(-50%, -50%) rotateY(${-carouselState.index * angle}deg)`;
  cards.forEach((card, i) => {
    const dist = Math.abs(((i - carouselState.index + n/2) % n) - n/2);
    const active = i === carouselState.index;
    card.style.opacity = active ? '1' : (dist > n/2 - 1 ? '0.35' : '0.7');
    card.style.filter = active ? 'none' : 'brightness(0.7)';
    card.classList.toggle('active', active);
  });
}

function resetAuto() {
  clearInterval(carouselState.timer);
  carouselState.timer = setInterval(() => {
    if (!carouselState.paused) {
      const n = $$('.carousel-card').length;
      carouselState.index = (carouselState.index + 1) % n;
      updateCarousel();
    }
  }, 3200);
}

// ---------- Dish modal ----------
function openDishModal(dish) {
  const modal = $('#dishModal');
  if (!modal) return;
  $('#modalImg').src = dish.img;
  $('#modalImg').alt = dish.name;
  $('#modalTag').textContent = dish.tag;
  $('#modalTitle').textContent = dish.name;
  $('#modalDesc').textContent = dish.desc;
  $('#modalShort').textContent = dish.short;
  const ul = $('#modalIngredients');
  ul.innerHTML = dish.ingredients.map(ing => `<li><span>${ing}</span><span>✓</span></li>`).join('');
  $('#modalAllergens').textContent = dish.allergens;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDishModal() {
  const modal = $('#dishModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  const modal = $('#dishModal');
  if (!modal) return;
  modal.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal-close')) closeDishModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDishModal(); });
}

// ---------- Lightbox (events) ----------
function initLightbox() {
  const lb = $('#lightbox');
  if (!lb) return;
  $$('.event-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      $('#lbImg').src = img.src;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.classList.contains('lb-close')) {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('open')) {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ---------- Floating WhatsApp button ----------
function initWaFloat() {
  if (document.querySelector('.wa-float')) return;
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = 'https://wa.me/2200193501864?text=Bonjour%2C%20je%20souhaite%20commander...';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Commander sur WhatsApp');
  a.innerHTML = '<img src="images/icons/icon-whatsapp.svg" alt="WhatsApp">';
  document.body.appendChild(a);
}

// ---------- Boot ----------
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initReveal();
  initCarousel();
  initModal();
  initLightbox();
  initMenuGrid();
  initWaFloat();
});
