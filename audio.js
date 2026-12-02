// Modul Audio DIGI-BARET — Backsound Petualangan Multi-Layer (Melodi + Akor + Bass + Perkusi)
class AudioManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmTimer = null;
    this.victoryTimer = null;
    this.bgmAktif = false;
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  nada(freq, durasi, tipe = "triangle", volume = 0.1, jeda = 0) {
    if (this.muted || !freq) return;
    this.init();
    if (!this.ctx) return;

    const mulai = this.ctx.currentTime + jeda;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = tipe;
    osc.frequency.setValueAtTime(freq, mulai);

    gain.gain.setValueAtTime(0.001, mulai);
    gain.gain.exponentialRampToValueAtTime(volume, mulai + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, mulai + durasi);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(mulai);
    osc.stop(mulai + durasi + 0.03);
  }

  // Ketukan perkusi ringan (shaker/langkah pendakian)
  ketukRingan(volume = 0.018) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const dur = 0.04;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 3200;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(hp);
    hp.connect(g);
    g.connect(this.ctx.destination);
    src.start();
  }

  // Musik latar petualangan pendakian 32 ketukan (ceria, berirama, tidak monoton)
  mulaiBGM() {
    if (this.bgmAktif || this.muted) return;
    this.init();
    this.hentikanSemuaMusik();
    this.bgmAktif = true;

    // Melodi utama (Gaya RPG petualangan alam, 32 step dengan variasi bagian A & B)
    const melodi = [
      // Bagian A (semangat berangkat mendaki)
      523.25, 0, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33,
      659.25, 0, 783.99, 659.25, 587.33, 523.25, 440.00, 0,
      // Bagian B (menaiki puncak, lebih dinamis)
      587.33, 659.25, 783.99, 880.00, 1046.50, 880.00, 783.99, 659.25,
      783.99, 659.25, 587.33, 659.25, 523.25, 0, 392.00, 0
    ];

    // Progresi Bass ceria (C -> G -> Am -> F -> Dm -> G -> C -> G)
    const bass = [
      130.81, 196.00, 130.81, 196.00, 196.00, 246.94, 196.00, 146.83,
      220.00, 164.81, 220.00, 164.81, 174.61, 220.00, 174.61, 130.81,
      146.83, 220.00, 146.83, 220.00, 196.00, 246.94, 196.00, 146.83,
      174.61, 196.00, 130.81, 196.00, 130.81, 164.81, 196.00, 146.83
    ];

    // Petikan akor lembut seperti gitar/ukulele pendaki
    const arpeggio = [
      261.63, 329.63, 392.00, 329.63, 293.66, 392.00, 493.88, 392.00,
      220.00, 329.63, 440.00, 329.63, 261.63, 349.23, 440.00, 349.23
    ];

    let step = 0;

    const mainkanLangkah = () => {
      if (this.muted || !this.bgmAktif) return;
      const i = step % 32;

      // 1. Melodi utama (suara flute/marimba lembut)
      if (melodi[i] > 0) {
        this.nada(melodi[i], 0.24, "triangle", 0.055, 0);
      }

      // 2. Bass berjalan tiap ketukan genap
      if (i % 2 === 0) {
        this.nada(bass[i], 0.32, "sine", 0.05, 0);
      }

      // 3. Petikan akor ringan
      this.nada(arpeggio[i % 16], 0.16, "sine", 0.022, 0.02);

      // 4. Irama langkah/perkusi ringan di ketukan ganjil
      if (i % 2 === 1) {
        this.ketukRingan(0.016);
      }

      step++;
    };

    mainkanLangkah();
    this.bgmTimer = setInterval(mainkanLangkah, 220);
  }

  hentikanSemuaMusik() {
    this.bgmAktif = false;
    if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
    if (this.victoryTimer) { clearInterval(this.victoryTimer); this.victoryTimer = null; }
  }

  klik() {
    this.nada(640, 0.055, "triangle", 0.09, 0);
  }

  benar() {
    this.nada(523.25, 0.12, "triangle", 0.13, 0);
    this.nada(659.25, 0.12, "triangle", 0.13, 0.08);
    this.nada(783.99, 0.14, "triangle", 0.14, 0.16);
    this.nada(1046.5, 0.26, "triangle", 0.14, 0.24);
  }

  salah() {
    this.nada(311.13, 0.16, "sawtooth", 0.065, 0);
    this.nada(246.94, 0.24, "sawtooth", 0.065, 0.13);
  }

  naikPos() {
    [392, 493.88, 587.33, 783.99].forEach((f, i) => {
      this.nada(f, 0.2, "triangle", 0.12, i * 0.08);
    });
  }

  // Suara euforia + lagu kemenangan saat sampai Puncak
  finish() {
    if (this.muted) return;
    this.hentikanSemuaMusik();
    this.init();

    // 1. Sorak euforia / tepuk tangan
    if (this.ctx) {
      const durasiSorak = 1.5;
      const bufferSize = this.ctx.sampleRate * durasiSorak;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1150;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.1;
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
    }

    // 2. Fanfare kemenangan
    [
      { f: 523.25, t: 0.0, d: 0.14 },
      { f: 659.25, t: 0.13, d: 0.14 },
      { f: 783.99, t: 0.26, d: 0.14 },
      { f: 1046.5, t: 0.40, d: 0.55 }
    ].forEach(n => this.nada(n.f, n.d, "triangle", 0.16, n.t));

    // 3. Lagu kemenangan ceria berulang
    setTimeout(() => {
      if (this.muted) return;
      const laguMenang = [523.25, 659.25, 783.99, 1046.5, 880.00, 783.99, 659.25, 783.99];
      const bassMenang = [261.63, 196.00, 220.00, 174.61];
      let idx = 0;
      this.victoryTimer = setInterval(() => {
        if (this.muted) return;
        this.nada(laguMenang[idx % laguMenang.length], 0.26, "triangle", 0.065, 0);
        if (idx % 2 === 0) {
          this.nada(bassMenang[(idx / 2) % bassMenang.length], 0.35, "sine", 0.045, 0);
        }
        idx++;
      }, 280);
    }, 1150);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.hentikanSemuaMusik();
    } else {
      this.mulaiBGM();
    }
    return this.muted;
  }
}

export const audio = new AudioManager();