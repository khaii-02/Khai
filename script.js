// ======================================================
// KODE UNTUK MASUK - GANTI DI SINI KALAU MAU UBAH KODENYA
// ======================================================
const SECRET_CODE = "060626";

// ======================================================
// GERBANG KODE
// ======================================================
const codeInput = document.getElementById("code-input");
const gateError = document.getElementById("gate-error");
const gateBox = document.querySelector(".gate-box");

function tryUnlock() {
  if (codeInput.value.trim() === SECRET_CODE) {
    transitionTo("hub");
  } else {
    gateError.classList.add("show");
    gateBox.classList.add("shake");
    setTimeout(() => gateBox.classList.remove("shake"), 400);
  }
}

// ======================================================
// KEYPAD ANGKA (kayak kalkulator, gak perlu keyboard HP)
// ======================================================
document.querySelectorAll(".key[data-num]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (codeInput.value.length < 6) {
      codeInput.value += btn.dataset.num;
    }
  });
});

document.getElementById("key-clear").addEventListener("click", () => {
  codeInput.value = codeInput.value.slice(0, -1);
});

document.getElementById("key-enter").addEventListener("click", tryUnlock);

// ======================================================
// NAVIGASI ANTAR HALAMAN (love kecil, tombol kembali)
// ======================================================
document.querySelectorAll("[data-target]").forEach((el) => {
  el.addEventListener("click", () => {
    transitionTo(el.dataset.target);
  });
});

function transitionTo(targetId) {
  const overlay = document.getElementById("petal-overlay");
  spawnPetals(34);

  setTimeout(() => {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById("screen-" + targetId).classList.add("active");
    // scroll ke atas tiap pindah ke halaman panjang
    const target = document.getElementById("screen-" + targetId);
    if (target.classList.contains("scroll-page")) target.scrollTop = 0;
  }, 750);

  setTimeout(() => {
    overlay.innerHTML = "";
  }, 2300);
}

// ======================================================
// EFEK BUNGA JATUH (putih & pink soft) SAAT TRANSISI
// Pakai emoji bunga asli biar jelas kelihatan.
// Mau ganti jenis bunganya? tinggal ubah array "flowers" di bawah ini.
// ======================================================
function spawnPetals(count) {
  const overlay = document.getElementById("petal-overlay");
  const flowers = ["🌸", "💮", "🌸", "💮", "🤍"];

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    const size = 18 + Math.random() * 16;
    petal.style.fontSize = size + "px";
    petal.style.left = Math.random() * 100 + "vw";
    const duration = 1.6 + Math.random() * 1.1;
    petal.style.animationDuration = duration + "s";
    petal.style.animationDelay = Math.random() * 0.4 + "s";
    overlay.appendChild(petal);
  }
}

// ======================================================
// TOMBOL PUTAR LAGU
// ======================================================
const btnMusic = document.getElementById("btn-music");
const bgAudio = document.getElementById("bg-audio");
const musicIcon = document.getElementById("music-icon");
const musicLabel = document.getElementById("music-label");

btnMusic.addEventListener("click", () => {
  if (bgAudio.paused) {
    bgAudio.play().catch(() => {});
    musicIcon.textContent = "❚❚";
    musicLabel.textContent = "Jeda lagu";
  } else {
    bgAudio.pause();
    musicIcon.textContent = "♪";
    musicLabel.textContent = "Putar lagu kita";
  }
});

// ======================================================
// GENERATE 100 KOTAK REASON (tinggal klik teksnya dan ganti isinya)
// ======================================================
const reasonGrid = document.getElementById("reason-grid");
const reasons = [
  "Karena kamu cantik",
  "Karena kamu baik duut",
  "Karena aku loh sayang kamu ",
  "Karena aku juga cinta kamu ",
  "Karena kamu selalu memahami aku",
  "Karena kamu dd ntik",
  "Karena kamu kocak dut",
  "Karena kamu kadang aneh juga dut, prenk",
  "Karena kamulah prinses tidurku yang",
  "Karena ndut pemarah",
  "Karena ndut suka mengomel-omel",
  "Karena ndut pundungan",
  "Karena kamu gampang bosan sama setup",
  "Karena suka bingung",
  "Karena aku suka kamu ",
  "Karena bingung itu kamu jadi sering nanya pendapat aku",
  "Karena kamuu selalu cantik disemua situasi",
  "Karena ndut bawel",
  "Karena ndut rewel",
  "Karena duut selalu kangen isa",
  "Karena kamu selalu sabar dengerin aku cerita",
  "Karena kamu bikin aku ngerasa dihargai",
  "Karena aku cinta kamu lagi",
  "Karena pap kamu setiap harinya bikin aku semangat dut",
  "Karena kamu suka ngatain aku jamet",
  "Karena kamu demen nyari aib aku",
  "Karena kamu pernah fotoin aku pas tidur",
  "Karena kamu cantik part 3",
  "Karena kamu suka pake stiker muka jelek aku",
  "Karena kamu demen nyogok aku pake pap kamu kalo pas mau mandi",
  "Karena kamu gasuka aku tinggal",
  "Karena kamu ndut mau aku lahap",
  "Karena kamu demen aku ketekin",
  "Karena kamu bisa aku peluk",
  "Karena kamu demen aku ciumin",
  "Karena kamu sering minta buat cium",
  "Karena rambut kamu fluffy banget",
  "Karena kamu atlet nba *katanya yang",
  "Karena kamu keren udah menang lomba dut",
  "Karena kamu ga gengsi minta maaf sama isa",
  "Karena kamu selalu mau berusaha",
  "Karena aku sayang kamu lagi",
  "Karena kamu selalu mau belajar dengan isa",
  "Karena kamu demen ngasih isa minigift",
  "Karena kamu selalu ripost st isa",
  "Karena kamu bandel dut",
  "Karena kamu hobinya drakoran gatau waktu",
  "Karena kamu lebih milih sama tidur daripada aku dut hm",
  "Karena kamu demen memble",
  "Karena kamu gabisa jelek",
  "Karena kamu kaya bayi",
  "Karena kamu bocil banget dut, anak 5 th km ya?",
  "Karena kamu demen doggy yang",
  "Karena kamu nyimup banget edan",
  "Karena kamu suka nurut ke aku",
  "Karena kamu keren udah sampai di titik ini walaupun sering sakit-sakit dut",
  "Karena kamu cantik part 4",
  "Karena kamu bidadari aku yang",
  "Karena kamu mau aku ajak roblox an",
  "Karena kamu hobi banget nistain aku yang",
  "Karena kamu demen nembakin aku kalo mabar vd",
  "Karena kamu ga pernah bener kalo main map duo",
  "Karena kamu ava roblolnya cewe yang",
  "Karena kamu lucu imup dut",
  "Karena pistol kamu jarang kopong yang *preng",
  "Karena kamu rela aku incer kalo jadi killer dut",
  "Karena kamu demen pundung habis mabar",
  "Karena kamu banyap omong yang",
  "Karena kamu nerima aku yang",
  "Karena kamu selalu nungguin aku kelar kelas",
  "Karena kamu selalu membalas cinta aku",
  "Karena kamu demen bikin gebrakan tiap harinya",
  "Karena kamu selalu punya cara untuk menyayangi aku",
  "Karena kamu selalu cari aku klo bibirnya kering",
  "Karena kamu cantik terus",
  "Karena kamu selalu ada cara biar hubungan kita ga flat dut",
  "Karena kamu kalo sakit rewelnya ke aku",
  "Karena kamu kalo fotoin aku suka ga bener",
  "Karena kamu selalu rusuhin aku klo bilang aku mau bolos",
  "Karena kamu demen spam kangen aku",
  "Karena kamu selalu sabar pas aku mati lampu",
  "Karena kamu pacarku",
  "Karena kamu cintaku",
  "Karena kamu kasihku",
  "Karena kamu belahan jiwaku yang",
  "Karena kamu bisa hilangin capek aku",
  "Karena kamu selalu bisa jadi tempat aku bersandar",
  "Karena kamu demen minta aku bangunin",
  "Karena kamu susah tapi bangunnya",
  "Karena kamu anak piyik",
  "Karena kamu cantik part kesekian",
  "Karena kamu demen recokin aku",
  "Karena kamu selalu yakinin dan semangatin aku",
  "Karena kamu sering mimpiin aku",
  "Karena kamu pocecip yang gua suka",
  "Karena kamu selalu memberikan aku waktu untuk sendiri",
  "Karena kamu menyenangkan untuk aku",
  "Karena kamu itu yaudah kamu",
  "Karena kamu itu joel yang, pacarku.",
  "Karena kamu joelku ",
  "Bahkan sebenarnya ini ga cukup buat ngasih tau gimana cintaku ke kamu yang.",
  // ...lanjutin sampai 100, tiap alasan dipisah koma
];

reasons.forEach((text, index) => {
  const box = document.createElement("div");
  box.className = "reason-box";
  box.innerHTML = `
    <span class="reason-number">#${index + 1}</span>
    <span class="reason-text">${text}</span>
  `;
  reasonGrid.appendChild(box);
});

// ======================================================
// ORBIT LOVE KECIL (dikontrol JS, bukan animasi CSS)
// - love kecil geser kiri<->kanan mengelilingi love besar
// - membesar & lebih terang saat "di depan", mengecil & meredup saat "di belakang"
// - z-index otomatis: di depan menutupi love besar, di belakang tertutup
// Mau ubah kecepatan orbit? ganti angka ORBIT_PERIOD_MS di bawah (satuan ms per 1 putaran penuh)
// ======================================================
const ORBIT_PERIOD_MS = 30000;
const orbitWrap = document.querySelector(".orbit-wrap");
const orbitItems = document.querySelectorAll(".orbit-item");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function radiusX() {
  return orbitWrap.offsetWidth * 0.4;
}

function renderOrbitFrame(progress) {
  // progress: 0..1 mewakili satu putaran penuh
  const baseAngle = progress * Math.PI * 2;
  const rx = radiusX();

  orbitItems.forEach((item) => {
    const offsetDeg = parseFloat(item.dataset.angle);
    const angle = baseAngle + (offsetDeg * Math.PI) / 180;
    const x = Math.sin(angle) * rx;
    const depth = Math.cos(angle); // 1 = paling depan, -1 = paling belakang

    const scale = 0.62 + 0.38 * ((depth + 1) / 2);
    const opacity = 0.65 + 0.35 * ((depth + 1) / 2);

    const face = item.querySelector(".orbit-face");
    face.style.transform = `translate(-50%, -50%) translate(${x}px, 0) scale(${scale})`;
    face.style.opacity = opacity;
    item.style.zIndex = depth > 0 ? 10 : 1;
  });
}

if (reduceMotion) {
  // kalau user set "reduce motion", tampilkan posisi diam tersebar, gak usah animasi
  renderOrbitFrame(0);
} else {
  let startTime = null;
  function orbitLoop(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = (timestamp - startTime) % ORBIT_PERIOD_MS;
    renderOrbitFrame(elapsed / ORBIT_PERIOD_MS);
    requestAnimationFrame(orbitLoop);
  }
  requestAnimationFrame(orbitLoop);
}