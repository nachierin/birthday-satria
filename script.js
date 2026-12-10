const pages = [...document.querySelectorAll('.page')];
const record = document.getElementById('record');
const playBtn = document.getElementById('playBtn');
let started = false;

function showPage(index) {
  const current = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, i) => page.classList.toggle('active', i === current));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add page-to-page navigation automatically.
pages.forEach((page, index) => {
  if (index === 0) return;
  const nav = document.createElement('div');
  nav.className = 'page-nav';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '← Back';
  back.addEventListener('click', () => showPage(index - 1));
  nav.appendChild(back);

  if (index < pages.length - 1) {
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'next';
    next.textContent = 'Next →';
    next.addEventListener('click', () => showPage(index + 1));
    nav.appendChild(next);
  } else {
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'next';
    again.textContent = '↻ Start Again';
    again.addEventListener('click', () => showPage(0));
    nav.appendChild(again);
  }
  page.querySelector('.content, .letter-card')?.appendChild(nav);
});

playBtn.addEventListener('click', () => {
  if (!started) {
    started = true;
    record.classList.add('playing');
    launchConfetti();
  }
  showPage(1);
});

// Photo gallery: show two polaroids at a time, with five small sets total.
const photos = [...document.querySelectorAll('.photo')];
const photoCount = document.getElementById('photoCount');
const photoPrev = document.getElementById('photoPrev');
const photoNext = document.getElementById('photoNext');
let photoSet = 0;
const photosPerSet = 2;
const totalSets = Math.ceil(photos.length / photosPerSet);

photos.forEach((photo) => {
  const img = photo.querySelector('img');
  const frame = photo.querySelector('.photo-frame');
  img.addEventListener('load', () => frame.classList.add('has-image'));
  img.addEventListener('error', () => frame.classList.remove('has-image'));
  if (img.complete && img.naturalWidth > 0) frame.classList.add('has-image');
});

function showPhotoSet() {
  photos.forEach((photo, index) => {
    photo.hidden = index < photoSet * photosPerSet || index >= (photoSet + 1) * photosPerSet;
  });
  photoCount.textContent = `${String(photoSet + 1).padStart(2, '0')} / ${String(totalSets).padStart(2, '0')}`;
  photoPrev.disabled = photoSet === 0;
  photoNext.disabled = photoSet === totalSets - 1;
  photoPrev.style.opacity = photoPrev.disabled ? '.35' : '1';
  photoNext.style.opacity = photoNext.disabled ? '.35' : '1';
}
photoPrev.addEventListener('click', () => { if (photoSet > 0) { photoSet--; showPhotoSet(); } });
photoNext.addEventListener('click', () => { if (photoSet < totalSets - 1) { photoSet++; showPhotoSet(); } });
showPhotoSet();

function launchConfetti() {
  const box = document.getElementById('confetti');
  const colors = ['#789879', '#dce8d5', '#f0dca5', '#a9c2a5', '#f3efdf'];
  for (let i = 0; i < 90; i++) {
    const bit = document.createElement('i');
    bit.style.left = Math.random() * 100 + '%';
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDelay = Math.random() * 1.2 + 's';
    bit.style.animationDuration = (3 + Math.random() * 2) + 's';
    bit.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(bit);
    setTimeout(() => bit.remove(), 6000);
  }
}
