// Variabel untuk parameter transformasi geometri
let posX, posY;
let sudutRotasi = 0;
let skala = 1;
let refleksiX = 1; // 1 = normal, -1 = terbalik horizontal
let kemiringan = 0; // shearX dalam radian

function setup() {
  let canvas = createCanvas(700, 450);
  canvas.parent('canvas-container');
  
  // Posisi awal di tengah canvas
  posX = width / 2;
  posY = height / 2;
  angleMode(RADIANS);
}

function draw() {
  background(225, 240, 255); // Warna langit cerah

  // Gambar grid koordinat tipis sebagai acuan visual transformasi
  gambarGrid();

  // Simpan state transformasi saat ini
  push();

  // 1. Translasi (menggerakkan posisi objek)
  translate(posX, posY);

  // 2. Rotasi (memutar objek)
  rotate(sudutRotasi);

  // 3. Refleksi Horizontal (mencerminkan sumbu X)
  // 4. Skala (memperbesar / memperkecil objek)
  scale(refleksiX * skala, skala);

  // 5. Shear (memberikan efek kemiringan horizontal)
  shearX(kemiringan);

  // Gambar objek pesawat 2D
  gambarPesawat();

  // Kembalikan state transformasi
  pop();

  // Tampilkan info nilai transformasi di pojok kiri atas canvas
  tampilkanStatus();
}

function gambarPesawat() {
  stroke(30);
  strokeWeight(2);

  // Badan pesawat (persegi panjang utama)
  fill(240, 240, 245);
  rect(-70, -15, 130, 30, 4);

  // Moncong / hidung pesawat (segitiga depan)
  fill(239, 68, 68); // merah
  triangle(60, -15, 60, 15, 100, 0);

  // Sayap atas (segitiga)
  fill(59, 130, 246); // biru
  triangle(-25, -15, 25, -15, -15, -65);

  // Sayap bawah (segitiga)
  triangle(-25, 15, 25, 15, -15, 65);

  // Ekor atas (segitiga belakang)
  fill(239, 68, 68); // merah
  triangle(-70, -15, -45, -15, -75, -45);

  // Ekor bawah (persegi panjang kecil / sirip belakang)
  fill(59, 130, 246);
  rect(-82, -6, 12, 12);

  // Jendela kokpit (persegi panjang kecil)
  fill(56, 189, 248);
  rect(25, -9, 20, 10, 2);
}

function gambarGrid() {
  stroke(200, 220, 240);
  strokeWeight(1);
  for (let x = 0; x < width; x += 50) {
    line(x, 0, x, height);
  }
  for (let y = 0; y < height; y += 50) {
    line(0, y, width, y);
  }
}

function tampilkanStatus() {
  fill(15, 23, 42);
  noStroke();
  textSize(12);
  textAlign(LEFT, TOP);
  text(
    `Posisi (W/A/S/D): (${posX.toFixed(0)}, ${posY.toFixed(0)})\n` +
    `Rotasi (R): ${degrees(sudutRotasi).toFixed(0)}°\n` +
    `Skala (+/-): ${skala.toFixed(2)}x\n` +
    `Refleksi X (X): ${refleksiX === 1 ? 'Normal' : 'Tercermin'}\n` +
    `Kemiringan (H): ${degrees(kemiringan).toFixed(0)}°`,
    12, 12
  );
}

function keyPressed() {
  // Translasi: W, A, S, D
  if (key === 'w' || key === 'W') {
    posY -= 15;
  } else if (key === 's' || key === 'S') {
    posY += 15;
  } else if (key === 'a' || key === 'A') {
    posX -= 15;
  } else if (key === 'd' || key === 'D') {
    posX += 15;
  }

  // Rotasi: R (putar 15 derajat tiap tekan)
  else if (key === 'r' || key === 'R') {
    sudutRotasi += radians(15);
  }

  // Skala: + (termasuk tombol = pada keyboard) dan -
  else if (key === '+' || key === '=') {
    skala += 0.1;
  } else if (key === '-' || key === '_') {
    skala = max(0.2, skala - 0.1); // batas minimum agar tidak hilang
  }

  // Refleksi Horizontal: X
  else if (key === 'x' || key === 'X') {
    refleksiX *= -1;
  }

  // Kemiringan / Shear: H
  else if (key === 'h' || key === 'H') {
    kemiringan += radians(10);
    if (degrees(kemiringan) > 40) {
      kemiringan = radians(-40);
    }
  }

  // Reset: Spasi
  else if (key === ' ') {
    posX = width / 2;
    posY = height / 2;
    sudutRotasi = 0;
    skala = 1;
    refleksiX = 1;
    kemiringan = 0;
  }
}