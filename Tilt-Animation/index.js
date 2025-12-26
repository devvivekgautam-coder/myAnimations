const card = document.querySelector('.tilt-card');

card.addEventListener('mousemove', (e) => {
  const x = e.offsetX;
  const y = e.offsetY;
  const w = card.offsetWidth;
  const h = card.offsetHeight;

  const rotateX = ((y / h) - 0.5) * 20;
  const rotateY = ((x / w) - 0.5) * -20;

  card.style.transform =
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0) rotateY(0)';
});