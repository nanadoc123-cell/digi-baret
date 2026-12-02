// Peta Gunung Khusus menggunakan peta-gunung.jpg + Jalur Mengikuti Lereng ke Puncak
let gambarPeta = null;
let petaSiap = false;

function muatGambarPeta(callback) {
  if (gambarPeta) return;
  gambarPeta = new Image();
  gambarPeta.src = "peta-gunung.jpg";
  gambarPeta.onload = () => {
    petaSiap = true;
    if (callback) callback();
  };
}

export function gambarGunungPendaki(canvas, daftarPendaki = []) {
  if (!canvas) return;
  muatGambarPeta(() => gambarGunungPendaki(canvas, daftarPendaki));

  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width;
  const h = rect.height;

  // 1. Latar khusus peta-gunung.jpg (tampil penuh dari Basecamp hingga ujung Puncak tanpa terpotong)
  if (petaSiap && gambarPeta) {
    ctx.drawImage(gambarPeta, 0, 0, w, h);
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#38bdf8");
    sky.addColorStop(1, "#15803d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
  }

  // 2. Titik Jalur tepat dari Basecamp (bawah) sampai ujung paling atas Puncak
  const titik = [
    { x: w * 0.24, y: h * 0.87, label: "Start" },
    { x: w * 0.40, y: h * 0.74, label: "Pos 1" },
    { x: w * 0.53, y: h * 0.58, label: "Pos 2" },
    { x: w * 0.65, y: h * 0.42, label: "Pos 3" },
    { x: w * 0.75, y: h * 0.26, label: "Pos 4" },
    { x: w * 0.83, y: h * 0.11, label: "Puncak" }
  ];

  // Garis jalur emas
  ctx.save();
  ctx.strokeStyle = "rgba(15, 23, 42, 0.5)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(titik[0].x, titik[0].y);
  for (let i = 1; i < titik.length; i++) ctx.lineTo(titik[i].x, titik[i].y);
  ctx.stroke();

  ctx.strokeStyle = "#fde047";
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.moveTo(titik[0].x, titik[0].y);
  for (let i = 1; i < titik.length; i++) ctx.lineTo(titik[i].x, titik[i].y);
  ctx.stroke();
  ctx.restore();

  // Lingkaran Pos & Label
  titik.forEach((tp, idx) => {
    ctx.beginPath();
    ctx.arc(tp.x, tp.y, idx === 5 ? 7 : 5.5, 0, Math.PI * 2);
    ctx.fillStyle = idx === 5 ? "#f59e0b" : "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#064e3b";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = "bold 10px 'Plus Jakarta Sans', sans-serif";
    const lw = ctx.measureText(tp.label).width + 10;
    ctx.fillStyle = "rgba(15, 23, 42, 0.76)";
    ctx.beginPath();
    ctx.roundRect(tp.x - lw / 2, tp.y + 8, lw, 15, 6);
    ctx.fill();

    ctx.fillStyle = idx === 5 ? "#fde047" : "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(tp.label, tp.x, tp.y + 19);
  });

  // Bendera Finish di Puncak
  const pnc = titik[5];
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(pnc.x, pnc.y - 6);
  ctx.lineTo(pnc.x, pnc.y - 28);
  ctx.stroke();
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.moveTo(pnc.x, pnc.y - 28);
  ctx.lineTo(pnc.x + 16, pnc.y - 22);
  ctx.lineTo(pnc.x, pnc.y - 16);
  ctx.closePath();
  ctx.fill();

  // 3. Gambar Aset Karakter Pendaki
  daftarPendaki.forEach((p, idx) => {
    const prog = Math.max(0, Math.min(1, p.progres || 0));
    const segTotal = titik.length - 1;
    const scaled = prog * segTotal;
    const segIdx = Math.min(segTotal - 1, Math.floor(scaled));
    const t = scaled - segIdx;

    const a = titik[segIdx];
    const b = titik[segIdx + 1];
    const offsetX = (idx - (daftarPendaki.length - 1) / 2) * 14;
    const cx = a.x + (b.x - a.x) * t + offsetX;
    const cy = a.y + (b.y - a.y) * t - 12;

    if (p.isSaya) {
      ctx.beginPath();
      ctx.arc(cx, cy - 6, 17, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(253, 224, 71, 0.55)";
      ctx.fill();
    }

    ctx.fillStyle = "#78350f";
    ctx.fillRect(cx - 8, cy - 11, 5, 10);

    ctx.fillStyle = p.warna || "#ef4444";
    ctx.beginPath();
    ctx.roundRect(cx - 4, cy - 12, 9, 12, 3);
    ctx.fill();

    ctx.fillStyle = "#fde68a";
    ctx.beginPath();
    ctx.arc(cx + 0.5, cy - 16, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.warna || "#ef4444";
    ctx.beginPath();
    ctx.arc(cx + 0.5, cy - 17.5, 4.8, Math.PI, 0);
    ctx.fill();

    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx + 6, cy - 10);
    ctx.lineTo(cx + 9, cy + 4);
    ctx.stroke();

    const label = p.isSaya ? `★ ${p.nama}` : p.nama;
    ctx.font = "bold 10px 'Plus Jakarta Sans', sans-serif";
    const teksW = ctx.measureText(label).width + 10;
    ctx.fillStyle = p.isSaya ? "#064e3b" : "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.roundRect(cx - teksW / 2, cy - 37, teksW, 15, 6);
    ctx.fill();

    ctx.fillStyle = p.isSaya ? "#fde047" : "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(label, cx, cy - 26);
  });
}