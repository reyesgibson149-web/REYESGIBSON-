const gameState = {
  mode: "walking", // "walking" au "driving"
  nearCar: false,
  nearNpc: false,
  cash: 0,
  car: {
    x: 0,
    z: 0,
    speed: 0,
    angle: 0,
    maxSpeed: 14,
    accel: 20,
    turnSpeed: 2.2
  },
  player: {
    x: 0,
    z: 3,
    speed: 5
  },
  npcs: [
    {
      name: "Mira",
      x: 2,
      z: 1,
      greeting: "Karibu Reyes City! Unaweza kupanda gari au kuelekea Harbor Mall kwa utulivu."
    }
  ]
};

function toggleCar() {
  if (gameState.mode === "walking" && gameState.nearCar) {
    gameState.mode = "driving";
    gameState.car.speed = 0;
  } else if (gameState.mode === "driving") {
    gameState.player.x = gameState.car.x + 2;
    gameState.player.z = gameState.car.z;
    gameState.mode = "walking";
  }
}

function updateCar(dt, throttle, steer) {
  if (gameState.mode !== "driving") return;

  const car = gameState.car;
  car.speed += throttle * car.accel * dt;
  car.speed *= 0.96;
  car.speed = Math.max(-car.maxSpeed * 0.5, Math.min(car.maxSpeed, car.speed));

  if (Math.abs(car.speed) > 0.2) {
    const direction = car.speed >= 0 ? 1 : -1;
    car.angle += steer * car.turnSpeed * direction * dt;
  }

  car.x += Math.sin(car.angle) * car.speed * dt;
  car.z += Math.cos(car.angle) * car.speed * dt;

  gameState.player.x = car.x;
  gameState.player.z = car.z;
}

function getFriendlyNpcMessage(npc) {
  return `${npc.name}: ${npc.greeting}`;
}

window.ReyesGame = {
  gameState,
  toggleCar,
  updateCar,
  getFriendlyNpcMessage
};
