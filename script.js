// Sticky nav
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// 3D plate mouse tilt
const plate = document.getElementById('heroPlate');
const scene = plate?.parentElement;
if (plate && scene) {
  scene.addEventListener('mousemove', (e) => {
    const r = scene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    plate.style.transform = `rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg) scale(1.02)`;
  });
  scene.addEventListener('mouseleave', () => {
    plate.style.transform = 'rotateX(8deg) rotateY(-10deg)';
  });
}

// Collection data
const collection = [
  { name: 'Ankara Wax Print', tag: 'Ghana · By the yard', price: '₦18,000 / yd', img: 'images/cloth-ankara.jpg' },
  { name: 'Bonwire Kente', tag: 'Ghana · Hand-woven', price: '₦95,000 / strip', img: 'images/cloth-kente.jpg' },
  { name: 'Abeokuta Adire', tag: 'Nigeria · Indigo dyed', price: '₦32,000 / yd', img: 'images/cloth-adire.jpg' },
  { name: 'Bogolan Mudcloth', tag: 'Mali · Hand-painted', price: '₦48,000 / yd', img: 'images/cloth-mudcloth.jpg' },
  { name: 'Amber Agbada', tag: 'Ready-to-wear', price: '₦240,000', img: 'images/lookbook-1.jpg' },
  { name: 'Sunset Boubou', tag: 'Ready-to-wear', price: '₦185,000', img: 'images/lookbook-2.jpg' },
];

const grid = document.getElementById('collectionGrid');
if (grid) {
  grid.innerHTML = collection.map(c => `
    <article class="card reveal">
      <div class="card-img"><img src="${c.img}" alt="${c.name}" loading="lazy"/></div>
      <div class="card-body">
        <span class="tag">${c.tag}</span>
        <h3>${c.name}</h3>
        <div class="row"><span class="price">${c.price}</span><span>→</span></div>
      </div>
    </article>
  `).join('');
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Card tilt
document.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `perspective(1000px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg) translateY(-8px)`;
});
document.addEventListener('mouseout', (e) => {
  const card = e.target.closest('.card');
  if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
});

// Form
const form = document.getElementById('visitForm');
const note = document.getElementById('formNote');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  note.hidden = false;
  form.reset();
  setTimeout(() => note.hidden = true, 5000);
});
