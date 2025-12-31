const envelope = document.getElementById('envelope');
const doremonBox = document.getElementById('doremon-box');
const body = document.body;

envelope.addEventListener('click', () => {
  envelope.classList.add('open'); // flap opens
  body.style.background = "linear-gradient(135deg, #87CEEB, #0a1f3d)"; // change background

  setTimeout(() => {
    envelope.style.display = 'none';
    doremonBox.classList.add('show'); 
    startFallingHearts();
  }, 1000);
});

// Falling gentle blue hearts
function startFallingHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 25 + 15;
    heart.style.width = heart.style.height = size + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
  }
  setTimeout(startFallingHearts, 700);
}
