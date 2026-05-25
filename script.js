/* =============================================
   EMBER & OAK — MAIN SCRIPT
   ============================================= */

// ===== MENU DATA =====
const menuItems = [
  {
    id: 1, cat: 'mains',
    name: 'Truffle Risotto',
    desc: 'Arborio rice slow-cooked with black truffle shavings, parmesan foam, and roasted wild mushrooms.',
    price: '₹799',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=80',
    badge: 'Chef\'s Pick'
  },
  {
    id: 2, cat: 'mains',
    name: 'Oak-Smoked Salmon',
    desc: 'Cold-smoked Atlantic salmon, caper beurre blanc, dill oil, and crispy capers on brioche.',
    price: '₹699',
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80',
    badge: ''
  },
  {
    id: 3, cat: 'mains',
    name: 'Wood-Fired Margherita',
    desc: 'San Marzano tomato, fresh buffalo mozzarella, basil pesto, 90-second oak-fire bake.',
    price: '₹549',
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80',
    badge: 'Most Loved'
  },
  {
    id: 4, cat: 'mains',
    name: 'Herb Butter Tenderloin',
    desc: 'Grass-fed beef, garlic-herb butter, gratin potato, red wine jus reduction.',
    price: '₹1199',
    img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
    badge: 'Signature'
  },
  {
    id: 5, cat: 'starters',
    name: 'Burrata & Heirloom',
    desc: 'Creamy burrata, vine-ripened heirloom tomatoes, basil oil, sea salt flakes, sourdough crisps.',
    price: '₹399',
    img: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&q=80',
    badge: ''
  },
  {
    id: 6, cat: 'starters',
    name: 'Crispy Calamari',
    desc: 'Lightly battered squid rings, saffron aioli, lemon zest dust, micro herbs.',
    price: '₹349',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80',
    badge: ''
  },
  {
    id: 7, cat: 'drinks',
    name: 'Ember Cold Brew',
    desc: 'Single-origin Ethiopian beans, 18-hour cold steep, served over crystal ice with cream.',
    price: '₹249',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
    badge: 'House Special'
  },
  {
    id: 8, cat: 'drinks',
    name: 'Cardamom Rose Latte',
    desc: 'Steamed milk, house rose syrup, ground cardamom, topped with edible gold dust.',
    price: '₹279',
    img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80',
    badge: ''
  },
  {
    id: 9, cat: 'desserts',
    name: 'Crème Brûlée',
    desc: 'Vanilla-bean custard, caramelised sugar crust, fresh berries, Chantilly cream.',
    price: '₹299',
    img: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&q=80',
    badge: ''
  },
  {
    id: 10, cat: 'desserts',
    name: 'Dark Chocolate Lava',
    desc: '72% Valrhona chocolate fondant, vanilla bean ice cream, praline soil, raspberry coulis.',
    price: '₹349',
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80',
    badge: 'Must Try'
  }
];

// ===== RENDER MENU =====
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const filtered = filter === 'all' ? menuItems : menuItems.filter(i => i.cat === filter);
  grid.innerHTML = filtered.map((item, idx) => `
    <div class="menu-card" style="animation-delay: ${idx * 0.07}s">
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <button class="order-btn" onclick="handleOrder('${item.name}')">Order Now</button>
        </div>
      </div>
    </div>
  `).join('');
}

function handleOrder(name) {
  const msg = encodeURIComponent(`Hi! I'd like to order: ${name}`);
  window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
}

// Init menu
renderMenu();

// Tab filtering
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.cat);
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // back to top
  const btn = document.getElementById('backTop');
  if (window.scrollY > 400) btn.classList.add('visible');
  else btn.classList.remove('visible');
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== REVIEWS SLIDER =====
let reviewIndex = 0;
const track = document.getElementById('reviewsTrack');
const cards = document.querySelectorAll('.review-card');
const cardCount = cards.length;

function getCardWidth() {
  return cards[0] ? cards[0].offsetWidth + 24 : 384;
}

function updateSlider() {
  track.style.transform = `translateX(-${reviewIndex * getCardWidth()}px)`;
}

document.getElementById('nextBtn').addEventListener('click', () => {
  reviewIndex = (reviewIndex + 1) % cardCount;
  updateSlider();
});
document.getElementById('prevBtn').addEventListener('click', () => {
  reviewIndex = (reviewIndex - 1 + cardCount) % cardCount;
  updateSlider();
});

// Auto-slide
setInterval(() => {
  reviewIndex = (reviewIndex + 1) % cardCount;
  updateSlider();
}, 5000);

// ===== BOOKING FORM =====
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  this.style.display = 'none';
  document.getElementById('bookingSuccess').classList.add('show');
  setTimeout(() => {
    this.style.display = 'flex';
    document.getElementById('bookingSuccess').classList.remove('show');
    this.reset();
  }, 5000);
});

// ===== BACK TO TOP =====
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about, .menu, .gallery, .reviews, .booking, .contact').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(el);
});

// Fix hero section (don't hide it)
document.querySelector('.hero').style.opacity = '1';
document.querySelector('.hero').style.transform = 'none';
document.querySelector('.stats-strip').style.opacity = '1';
document.querySelector('.stats-strip').style.transform = 'none';

// ===== MIN DATE FOR BOOKING =====
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ===== SET CURRENT YEAR IN FOOTER =====
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
  footerYear.textContent = footerYear.textContent.replace('2026', new Date().getFullYear() || 2026);
}