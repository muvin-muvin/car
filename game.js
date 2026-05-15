const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");

let score = 0;

// Player Car

const player = {
  x: 170,
  y: 500,
  width: 60,
  height: 100,
  speed: 7,
  color: "white"
};

// Enemy Car

const enemy = {
  x: Math.random() * 340,
  y: -120,
  width: 60,
  height: 100,
  speed: 5,
  color: "red"
};

// Keyboard Input

const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

// Draw Road

function drawRoad() {

  ctx.fillStyle = "#444";
  ctx.fillRect(150, 0, 100, canvas.height);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 5;

  for (let i = 0; i < canvas.height; i += 40) {

    ctx.beginPath();

    ctx.moveTo(200, i);
    ctx.lineTo(200, i + 20);

    ctx.stroke();
  }
}

// Draw Car

function drawCar(car) {

  ctx.fillStyle = car.color;

  ctx.fillRect(
    car.x,
    car.y,
    car.width,
    car.height
  );
}

// Move Player

function movePlayer() {

  if (keys["ArrowLeft"] && player.x > 0) {
    player.x -= player.speed;
  }

  if (
    keys["ArrowRight"] &&
    player.x < canvas.width - player.width
  ) {
    player.x += player.speed;
  }
}

// Move Enemy

function moveEnemy() {

  enemy.y += enemy.speed;

  if (enemy.y > canvas.height) {

    enemy.y = -120;

    enemy.x = Math.random() * 340;

    score++;

    scoreText.innerText = "Score: " + score;

    // Increase difficulty

    enemy.speed += 0.2;
  }
}

// Collision Detection

function checkCollision() {

  return (
    player.x < enemy.x + enemy.width &&
    player.x + player.width > enemy.x &&
    player.y < enemy.y + enemy.height &&
    player.y + player.height > enemy.y
  );
}

// Main Game Loop

function gameLoop() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawRoad();

  movePlayer();

  moveEnemy();

  drawCar(player);

  drawCar(enemy);

  if (checkCollision()) {

    alert("Game Over");

    location.reload();
  }

  requestAnimationFrame(gameLoop);
}

// Start Game

gameLoop();