const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

const gravity = 0.5;

// Objek pemain
const player = {
    x: 50,
    y: 50,
    width: 30,
    height: 30,
    color: 'red',
    speed: 5,
    velocityX: 0,
    velocityY: 0,
    isJumping: false,
    onGround: false
};

// Objek platform
const platforms = [
    { x: 0, y: 550, width: 800, height: 50, color: 'green' }, // Platform dasar
    { x: 150, y: 400, width: 200, height: 20, color: 'brown' }, // Platform pertama
    { x: 450, y: 250, width: 200, height: 20, color: 'brown' },  // Platform kedua
    { x: 50, y: 300, width: 100, height: 20, color: 'darkblue' }, // Balok baru 1
    { x: 300, y: 150, width: 150, height: 20, color: 'darkred' }, // Balok baru 2
    { x: 600, y: 450, width: 120, height: 20, color: 'purple' }  // Balok baru 3
];

// Input keyboard
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Fungsi untuk menggambar pemain
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Fungsi untuk menggambar platform
function drawPlatforms() {
    platforms.forEach(platform => {
        ctx.fillStyle = platform.color;
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    });
}

// Fungsi untuk memperbarui logika game
function update() {
    // Gerak horizontal
    player.velocityX = 0;
    if (keys['a'] || keys['A']) {
        player.velocityX = -player.speed;
    }
    if (keys['d'] || keys['D']) {
        player.velocityX = player.speed;
    }

    // Gerak vertikal (melompat)
    if ((keys['w'] || keys['W'] || keys[' ']) && player.onGround) {
        player.velocityY = -15; // Kekuatan lompat
        player.onGround = false;
        player.isJumping = true;
    }

    // Terapkan gravitasi
    player.velocityY += gravity;
    
    // Perbarui posisi pemain
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Deteksi tabrakan dengan platform
    player.onGround = false;
    platforms.forEach(platform => {
        if (
            player.x < platform.x + platform.width &&
            player.x + player.width > platform.x &&
            player.y + player.height > platform.y &&
            player.y + player.height < platform.y + platform.height + player.velocityY &&
            player.velocityY >= 0 // Hanya deteksi saat jatuh
        ) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.onGround = true;
        }
    });

    // Batasi pemain agar tidak keluar dari layar horizontal
    if (player.x < 0) {
        player.x = 0;
    }
    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }
}

// Fungsi untuk menggambar semua objek
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Bersihkan canvas
    drawPlatforms();
    drawPlayer();
}

// Fungsi loop utama
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}




// Mulai permainan
loop();