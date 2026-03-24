const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");
ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; //rgba(255, 72, 0, 0.8)

class Metaball {
  constructor(x, y, radius, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.speedX = speedX;
    this.speedY = speedY;
  }

  update(canvas) {
    if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
      this.speedX *= -1;
    }
    if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
      this.speedY *= -1;
    }
  
    this.x += this.speedX;
    this.y += this.speedY;
  }

  draw(context) {
    context.beginPath();
    context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    context.fill();
  }
}

class MetaballsEffect {
  constructor() {
    this.metaballsArray = [];
  }

  init(numberOfBalls) {
    for (let i = 0; i < numberOfBalls; i++) {
      const x = Math.random() * (canvas.width - 40) + 20; 
      const y = Math.random() * (canvas.height - 40) + 20; 
      const radius = Math.random() * 20 + 10;
      const speedX = (Math.random() - 0.5) * 4; 
      const speedY = (Math.random() - 0.5) * 4;
      this.metaballsArray.push(new Metaball(x, y, radius, speedX, speedY));
    }
  }

  update() {
    this.metaballsArray.forEach(metaball => metaball.update(canvas));
  }

  draw(context) {
    this.metaballsArray.forEach(metaball => metaball.draw(context));
  }
}

const effect = new MetaballsEffect();
effect.init(30);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  effect.update();
  effect.draw(ctx);
  requestAnimationFrame(animate);
}

animate();