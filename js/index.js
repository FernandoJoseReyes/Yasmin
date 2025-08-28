function proceed() {
  document.getElementById("loaded").style.display = "none";
  var obj = document.getElementById("a");
  obj.play();
  startEffects();
  triggerFireworks(); // también arranca fuegos desde el inicio 🎆
}

function openCard(card) {
  card.classList.toggle("open");
  if (card.classList.contains("open")) {
    triggerFireworks();
  }
}

/* ======================
   🎊 EFECTOS CANVAS
====================== */
const canvas = document.getElementById("effects");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

/* ---------- Confeti ---------- */
let confettiParticles = [];
function randomColor() {
  const colors = ["#ff4081","#ffeb3b","#4caf50","#2196f3","#ff9800"];
  return colors[Math.floor(Math.random() * colors.length)];
}
function createConfetti() {
  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 10,
      h: 20,
      color: randomColor(),
      speed: Math.random() * 3 + 2,
      angle: Math.random() * 360
    });
  }
}
function updateConfetti() {
  confettiParticles.forEach((p) => {
    p.y += p.speed;
    p.angle += 5;
    if (p.y > canvas.height) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });
}
function drawConfetti() {
  confettiParticles.forEach((p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
}

/* ---------- Globos ---------- */
let balloons = [];
function createBalloons() {
  for (let i = 0; i < 15; i++) {
    balloons.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * canvas.height,
      radius: 25 + Math.random() * 15,
      color: randomColor(),
      speed: 1 + Math.random() * 1.5
    });
  }
}
function updateBalloons() {
  balloons.forEach((b) => {
    b.y -= b.speed;
    if (b.y < -50) {
      b.y = canvas.height + 50;
      b.x = Math.random() * canvas.width;
    }
  });
}
function drawBalloons() {
  balloons.forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();
    // cuerda
    ctx.strokeStyle = "#555";
    ctx.beginPath();
    ctx.moveTo(b.x, b.y + b.radius);
    ctx.lineTo(b.x, b.y + b.radius + 40);
    ctx.stroke();
  });
}

/* ---------- Fuegos artificiales ---------- */
let fireworks = [];
function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height / 2;
  const particles = [];
  for (let i = 0; i < 50; i++) {
    const angle = (i * Math.PI * 2) / 50;
    const speed = Math.random() * 4 + 2;
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: randomColor()
    });
  }
  fireworks.push(particles);
}
function updateFireworks() {
  fireworks.forEach((particles, index) => {
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.01;
    });
    if (particles[0].alpha <= 0) {
      fireworks.splice(index, 1);
    }
  });
}
function drawFireworks() {
  fireworks.forEach((particles) => {
    particles.forEach((p) => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  ctx.globalAlpha = 1;
}

/* ---------- Loop principal ---------- */
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  updateBalloons();
  drawBalloons();
  updateConfetti();
  drawConfetti();
  updateFireworks();
  drawFireworks();
  requestAnimationFrame(animate);
}

function startEffects() {
  createConfetti();
  createBalloons();
  animate();
}

function triggerFireworks() {
  createFirework();
  setInterval(createFirework, 1500);
}
