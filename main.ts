
<!DOCTYPE <html >
    <ArcadePhysicsEngine> lang="en" >
        <head>
        <meta charset="UTF-8" >
            <title>Mini Militia JS Concept < /title>
                < style >
                body {
    margin: 0;
    background - color: #222;
    display: flex;
    justify - content: center;
    align - items: center;
    height: 100vh;
}
canvas {
    background - color: #5c940d; /* Jungle/Grass land theme color */
    border: 4px solid #fff;
}
</style>
    < /head>
    < body >

    <canvas id="gameCanvas" width = "800" height = "500" > </canvas>

        < script >
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player properties configuration
const player = {
    x: 100,
    y: 300,
    width: 30,
    height: 40,
    color: "#3a5f0b", // Militia green soldier
    speed: 5,
    velY: 0,
    jumping: false
};

// World physics configurations
const physics = {
    gravity: 0.6,
    floorY: 450
};

// Track current keystrokes 
const keys = {};

window.addEventListener("keydown", function (e) {
    keys[e.code] = true;
});

window.addEventListener("keyup", function (e) {
    keys[e.code] = false;
});

// Primary Game update loop
function update() {
    // 1. Process Horizontal Movement
    if (keys["KeyA"] || keys["ArrowLeft"]) {
        player.x -= player.speed;
    }
    if (keys["KeyD"] || keys["ArrowRight"]) {
        player.x += player.speed;
    }

    // 2. Process Jumping Mechanics
    if ((keys["Space"] || keys["KeyW"] || keys["ArrowUp"]) && !player.jumping) {
        player.velY = -12; // Upward force vector
        player.jumping = true;
    }

    // 3. Apply Environment Physics 
    player.velY += physics.gravity;
    player.y += player.velY;

    // 4. Floor Collision Boundary Verification
    if (player.y >= physics.floorY - player.height) {
        player.y = physics.floorY - player.height;
        player.velY = 0;
        player.jumping = false;
    }

    // 5. Canvas Edge Boundaries Enforcement
    if (player.x < 0) player.x = 0;
    if (player.x > canvas.width - player.width) player.x = canvas.width - player.width;
}

// Visual rendering engine block
function draw() {
    // Clear canvas frame area
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Ground Level
    ctx.fillStyle = "#3e2723"; // Mud/Earth layer
    ctx.fillRect(0, physics.floorY, canvas.width, canvas.height - physics.floorY);

    // Draw Doodle Soldier Object
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Master Loop Controller
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start Game
gameLoop();
</script>

    < /body>
    < /html>
