// ── BUBBLES ──
(function () {
  const colors = ['#FFD93D', '#FF6B6B', '#74C7EC', '#6BCB77', '#C77DFF', '#FFB347'];
  const wrap = document.getElementById('bubblesContainer');
  for (let i = 0; i < 20; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const sz = 20 + Math.random() * 80;
    b.style.cssText = `
      width:${sz}px; height:${sz}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}%;
      animation-duration:${8 + Math.random() * 12}s;
      animation-delay:${Math.random() * 10}s;
    `;
    wrap.appendChild(b);
  }
})();

// ── DATA ──
const pets = [
  {
    id: 1, type: 'dog', emoji: '🐕', name: 'Kai', breed: 'Mix',
    img: 'images/pets/Kai.jpeg',
    bg: 'linear-gradient(135deg,#FFD93D,#FFB347)',
    tagColor: '#FFD93D', tagText: 'Dog 🐕',
    tagline: '"Sweet and cuddly"',
    age: '3 yrs', gender: 'Female', weight: '10 kg', fave: 'Belly rubs',
    tags: [{ t: 'Playful', c: '#FFD93D' }, { t: 'Cuddly', c: '#FF6B6B' }, { t: 'Loud', c: '#C77DFF' }],
    bio: 'Kiko is the resident chaos agent of the house. He wakes everyone up at 6AM with zoomies, demands cuddles at the worst times, and somehow always ends up in your spot on the couch. Also answers to "KiKi", "Baby Boy", and "Stop That".',
    loves: ['Belly rubs 🤲', 'Morning zoomies 🌀', 'Stealing socks 🧦', 'Your attention 24/7 👀', 'Snacks 🍖', 'Napping on you 😴'],
    stats: [{ val: '🏆', key: 'Boss' }, { val: '💤', key: 'Nap champ' }, { val: '🍖', key: 'Foodie' }]
  },
  {
    id: 2, type: 'fish', emoji: '🐠', name: 'Kaiden', breed: 'Kamfa',
    img: 'images/pets/Kaiden.jpeg',
    bg: 'linear-gradient(135deg,#6BCB77,#74C7EC)',
    tagColor: '#6BCB77', tagText: 'Fish 🐠',
    tagline: '"Shy and sweet"',
    age: '1 yr', gender: 'Male', weight: '5g', fave: 'Mirrors',
    tags: [{ t: 'Brave', c: '#6BCB77' }, { t: 'Sweet', c: '#74C7EC' }, { t: 'Loyal', c: '#FFD93D' }],
    bio: "Coco was rescued as a puppy and has been repaying the favor with endless love ever since. She greets you at the door every single day like you've been gone for a year. She's great with kids and absolutely terrified of plastic bags.",
    loves: ['Morning zoomies 🌀', 'Staring at mirrors 📱', 'Your attention 24/7 👀'],
    stats: [{ val: '🥰', key: 'Sweetheart' }, { val: '🦸', key: 'Rescue hero' }, { val: '🏃', key: 'Runner' }]
  },
  {
    id: 3, type: 'fish', emoji: '🐠', name: 'Kape', breed: 'Kamfa',
    img: 'images/pets/Kape.jpeg',
    bg: 'linear-gradient(135deg,#74C7EC,#4A90D9)',
    tagColor: '#74C7EC', tagText: 'Fish 🐠',
    tagline: '"Aggressive and always hungry"',
    age: '8 mo', gender: 'Male', weight: '9kg', fave: 'Foods',
    tags: [{ t: 'Bold', c: '#FF6B6B' }, { t: 'Curious', c: '#74C7EC' }, { t: 'Dramatic', c: '#C77DFF' }],
    bio: "Nori is the star of the aquarium and he knows it. Swims right up to the glass whenever anyone comes near, probably flexing. Has claimed the fake anemone as his personal throne and will aggressively defend it from absolutely nothing.",
    loves: ['Showing off 🌟', 'His anemone 🪸', 'Staring at you 👁️', 'Feeding time 🍽️', 'Bubble streams 💨', 'The spotlight 🔦'],
    stats: [{ val: '👑', key: 'Tank king' }, { val: '💃', key: 'Showoff' }, { val: '🔴', key: 'Vibrant' }]
  },
  {
    id: 4, type: 'dog', emoji: '🐕', name: 'Porky', breed: 'Mix',
    img: 'images/pets/Porky.jpeg',
    bg: 'linear-gradient(135deg,#FFB347,#FF6B6B)',
    tagColor: '#FFB347', tagText: 'Dog 🐕',
    tagline: '"Dramatic and fearless"',
    age: '4 yr', gender: 'Male', weight: '3g', fave: 'Sleeping',
    tags: [{ t: 'Sassy', c: '#FF6B6B' }, { t: 'Round', c: '#FFB347' }, { t: 'Iconic', c: '#6BCB77' }],
    bio: "Puffy is the smallest member of the family with the biggest personality. Absolutely fearless, will puff up at snails twice his size. Has a habit of staring at whoever is watching TV as if judging their choices. Certified drama fish.",
    loves: ['Staring intensely 😤', 'Your attention 24/7 👀', 'Puffing up 🎈', 'Exploring every corner 🔍', 'Being round 🟠'],
    stats: [{ val: '😤', key: 'Sassy' }, { val: '🎈', key: 'Puffer' }, { val: '🤏', key: 'Tiny giant' }]
  },
];

const gallery = [
  { id: 1, type: 'dog', tags: ['dog', 'cute'], emoji: '🐕', pet: 'Kai', img: 'images/pets/Kai.jpeg', size: 'tall', bg: '#FFD93D', caption: 'Monday mood: maximum floof, minimum effort.', hearts: 42 },
  { id: 2, type: 'fish', tags: ['fish'], emoji: '🐠', pet: 'Kape', img: 'images/pets/Kape.jpeg', size: 'medium', bg: '#74C7EC', caption: 'Living his best reef life. Zero complaints.', hearts: 38 },
  { id: 3, type: 'dog', tags: ['dog', 'cute'], emoji: '🐠', pet: 'Coco', img: 'images/pets/Kaiden.jpeg', size: 'short', bg: '#6BCB77', caption: 'She heard the word "walk" from three rooms away.', hearts: 61 },
  { id: 4, type: 'fish', tags: ['fish', 'cute'], emoji: '🐕', pet: 'Porky', img: 'images/pets/Porky.jpeg', size: 'tall', bg: '#FFB347', caption: 'Round and proud. Do not comment on his shape.', hearts: 55 },
  { id: 5, type: 'dog', tags: ['dog'], emoji: '🐕', pet: 'Kai', img: 'images/pets/Kai.jpeg', size: 'medium', bg: '#C77DFF', caption: 'Found napping in a sunbeam again. Peak dog.', hearts: 29 },
  { id: 6, type: 'fish', tags: ['fish'], emoji: '🐠', pet: 'Kape', img: 'images/pets/Kape.jpeg', size: 'short', bg: '#4A90D9', caption: 'Morning patrol. Everything checks out.', hearts: 33 },
  { id: 7, type: 'dog', tags: ['dog', 'cute'], emoji: '🐠', pet: 'Coco', img: 'images/pets/Kaiden.jpeg', size: 'tall', bg: '#FF6B6B', caption: 'Rescue queen posing for her debut photo shoot.', hearts: 78 },
  { id: 8, type: 'fish', tags: ['fish', 'cute'], emoji: '🐠', pet: 'Porky', img: 'images/pets/Porky.jpeg', size: 'medium', bg: '#FFD93D', caption: 'Caught him staring at the TV again. Judges everything.', hearts: 47 },
  { id: 9, type: 'dog', tags: ['dog'], emoji: '🐕', pet: 'Kai', img: 'images/pets/Kai.jpeg', size: 'short', bg: '#FFB347', caption: 'This is his "I did nothing wrong" face. Lies.', hearts: 52 },
  { id: 10, type: 'fish', tags: ['fish'], emoji: '🐠', pet: 'Kape', img: 'images/pets/Kape.jpeg', size: 'medium', bg: '#6BCB77', caption: 'He swam directly at the camera. Paparazzi.', hearts: 30 },
  { id: 11, type: 'dog', tags: ['dog', 'cute'], emoji: '🐠', pet: 'Coco', img: 'images/pets/Kaiden.jpeg', size: 'short', bg: '#74C7EC', caption: 'Bath day survivor. Look at that pout.', hearts: 66 },
  { id: 12, type: 'fish', tags: ['fish', 'cute'], emoji: '🐕', pet: 'Porky', img: 'images/pets/Porky.jpeg', size: 'tall', bg: '#C77DFF', caption: 'Defending his territory from an imaginary threat.', hearts: 44 },
];

// ── NAVIGATION ──
function go(id) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-pills a').forEach(a => a.classList.remove('active'));
  const el = document.getElementById('nav-' + id);
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMob() {
  document.getElementById('mobMenu').classList.toggle('open');
}

// ── RENDER PROFILES ──
function renderProfiles(filter) {
  const data = filter === 'all' ? pets : pets.filter(p => p.type === filter);
  document.getElementById('profilesGrid').innerHTML = data.map(p => `
    <div class="profile-card" onclick="openPetModal(${p.id})">
      <div class="profile-card-top" style="background:${p.bg};overflow:hidden;padding:0;">
        ${p.img
      ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;">`
      : `<span style="font-size:4rem">${p.emoji}</span>`}
        <span class="profile-type-tag" style="background:${p.tagColor}">${p.tagText}</span>
      </div>
      <div class="profile-card-body">
        <div class="pet-name-big">${p.name}</div>
        <div class="pet-tagline">${p.tagline}</div>
        <div class="pet-tags">
          ${p.tags.map(t => `<span class="pet-tag" style="color:var(--ink);background:${t.c}40;border-color:${t.c}">${t.t}</span>`).join('')}
        </div>
        <div class="pet-stats-row">
          ${p.stats.map(s => `<div class="pet-stat"><div class="pet-stat-val">${s.val}</div><div class="pet-stat-key">${s.key}</div></div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function filterProfiles(f, btn) {
  document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProfiles(f);
}

// ── PET MODAL ──
function openPetModal(id) {
  const p = pets.find(x => x.id === id);
  document.getElementById('pmTop').style.background = p.bg;
  document.getElementById('pmTop').style.padding = p.img ? '0' : '';
  document.getElementById('pmTop').style.overflow = p.img ? 'hidden' : '';
  document.getElementById('pmTop').innerHTML = p.img
    ? `<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;display:block;">`
    : p.emoji;
  document.getElementById('pmName').textContent = p.name;
  document.getElementById('pmBreed').textContent = p.breed + ' · ' + p.type.charAt(0).toUpperCase() + p.type.slice(1);
  document.getElementById('pmBio').textContent = p.bio;
  document.getElementById('pmFacts').innerHTML = [
    { k: 'Age', v: p.age }, { k: 'Gender', v: p.gender },
    { k: 'Weight', v: p.weight }, { k: 'Fave', v: p.fave }
  ].map(f => `<div class="pm-fact"><div class="pm-fact-label">${f.k}</div><div class="pm-fact-val">${f.v}</div></div>`).join('');
  document.getElementById('pmLoves').innerHTML = p.loves.map(l => `<span class="pm-love-tag" style="background:var(--yellow)">${l}</span>`).join('');
  document.getElementById('petModal').classList.add('open');
}

function closePetModal() {
  document.getElementById('petModal').classList.remove('open');
}

document.getElementById('petModal').addEventListener('click', function (e) {
  if (e.target === this) closePetModal();
});

// ── RENDER GALLERY ──
function renderGallery(filter) {
  const data = filter === 'all' ? gallery : gallery.filter(g => g.tags.includes(filter));
  document.getElementById('galleryGrid').innerHTML = data.map(g => `
    <div class="gallery-item" onclick="openLightbox(${g.id})">
      <div class="gal-photo ${g.size}" style="background:linear-gradient(135deg,${g.bg}60,${g.bg}90);overflow:hidden;padding:0;">
        ${g.img
      ? `<img src="${g.img}" alt="${g.pet}" style="width:100%;height:100%;object-fit:cover;display:block;">`
      : `<span style="font-size:4rem;display:flex;align-items:center;justify-content:center;height:100%;">${g.emoji}</span>`}
      </div>
      <div class="gal-overlay">
        <span class="gal-overlay-heart">❤️</span>
        <div class="gal-overlay-name">${g.pet}</div>
        <div class="gal-overlay-caption">${g.caption}</div>
      </div>
    </div>
  `).join('');
}

function filterGallery(f, btn) {
  document.querySelectorAll('.gal-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery(f);
}

// ── LIGHTBOX ──
function openLightbox(id) {
  const g = gallery.find(x => x.id === id);
  document.getElementById('lbPhoto').style.background = g.img ? 'none' : `linear-gradient(135deg,${g.bg}50,${g.bg}90)`;
  document.getElementById('lbPhoto').style.padding = g.img ? '0' : '';
  document.getElementById('lbPhoto').style.overflow = g.img ? 'hidden' : '';
  document.getElementById('lbPhoto').innerHTML = g.img
    ? `<img src="${g.img}" alt="${g.pet}" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;">`
    : `<span style="font-size:8rem">${g.emoji}</span>`;
  document.getElementById('lbPet').textContent = g.pet;
  document.getElementById('lbCaption').textContent = g.caption;
  document.getElementById('lbMeta').innerHTML = `
    <span class="lb-tag" style="background:var(--yellow)">❤️ ${g.hearts}</span>
    <span class="lb-tag" style="background:var(--sky)">${g.type === 'dog' ? '🐕 Dog' : '🐠 Fish'}</span>
  `;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) closeLightbox();
});

// ── TOAST ──
let _t;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(_t);
  _t = setTimeout(() => el.classList.remove('show'), 2800);
}

// ── INIT ──
renderProfiles('all');
renderGallery('all');
setTimeout(() => toast('Welcome! Click any pet to learn more 🐾'), 1000);
