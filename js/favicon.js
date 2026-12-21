const frames = [
  'assets/icons/favicon/pikachu-walk-0.png',
  'assets/icons/favicon/pikachu-walk-1.png',
  'assets/icons/favicon/pikachu-walk-2.png',
  'assets/icons/favicon/pikachu-walk-3.png',
];

// Précharge les images pour éviter tout clignotement
frames.forEach((src) => {
  const img = new Image();
  img.src = src;
});

const favicon = document.querySelector('link[rel~="icon"]');
let currentFrame = 0;

setInterval(() => {
  currentFrame = (currentFrame + 1) % frames.length;
  favicon.href = frames[currentFrame];
}, 180);
