const kits = ["ride", "crash1", "crash2", "kick", "tom", "snare", "openHH", "closedHH"];
const bgKits = ["cymbal-crash", "hit-hat", "kick", "snare", "tom"];

const container = document.querySelector(".container");
const topSection = document.querySelector(".top");
const midSection = document.querySelector(".mid");
const bottomSection = document.querySelector(".bottom");

const keyMap = {
  s: "ride",
  x: "ride",
  z: "ride",
  f: "crash1",
  d: "crash1",
  h: "crash2",
  g: "crash2",
  j: "openHH",
  k: "openHH",
  l: "openHH",
  m: "closedHH",
  ",": "closedHH",
  b: "snare",
  n: "snare",
  c: "tom",
  v: "tom",
  " ": "kick",
  " ": "kick",
};

const mouseMap = {
  left: "snare",
  right: "closedHH",
};

const audios = {};
const activeHover = new Set();

// Fade-out (buat HH & transisi halus)
const fadeOut = (audio, duration = 100) => {
  if (!audio || audio.paused) return;
  const step = 0.05;
  const interval = setInterval(() => {
    audio.volume -= step;
    if (audio.volume <= 0) {
      clearInterval(interval);
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 1;
    }
  }, duration / (1 / step));
};

// Main setup
kits.forEach((kit) => {
  const btn = document.createElement("button");
  btn.classList.add("btn");
  btn.innerHTML = kit;

  switch (kit) {
    case "crash1":
    case "crash2":
    case "ride":
      btn.style.backgroundImage = `url('images/${bgKits[0]}.png')`;
      topSection.appendChild(btn);
      break;
    case "kick":
      btn.style.backgroundImage = `url('images/${bgKits[2]}.png')`;
      bottomSection.appendChild(btn);
      break;
    case "tom":
      btn.style.backgroundImage = `url('images/${bgKits[4]}.png')`;
      midSection.appendChild(btn);
      break;
    case "snare":
      btn.style.backgroundImage = `url('images/${bgKits[3]}.png')`;
      midSection.appendChild(btn);
      break;
    case "openHH":
      btn.style.backgroundImage = `url('images/${bgKits[1]}.png')`;
      topSection.appendChild(btn);
      break;
    case "closedHH":
      btn.style.backgroundImage = `url('images/${bgKits[1]}.png')`;
      midSection.appendChild(btn);
      break;
  }

  const baseAudio = document.createElement("audio");
  baseAudio.src = `audio/${kit}.mp3`;
  baseAudio.volume = 1;
  audios[kit] = [];
  container.appendChild(baseAudio);

  btn.addEventListener("mouseenter", () => activeHover.add(btn));
  btn.addEventListener("mouseleave", () => activeHover.delete(btn));

  const playSound = () => {
    if (kit === "closedHH" && audios["openHH"]?.length)
      audios["openHH"].forEach((a) => fadeOut(a, 120));

    const audio = baseAudio.cloneNode(true);
    container.appendChild(audio);
    audio.play();
    audios[kit].push(audio);

    // limit stacking: fade-out older ones if too many or too close
    const now = Date.now();
    audios[kit] = audios[kit].filter((a) => !a.ended);

    audios[kit].forEach((a, i) => {
      if (audios[kit].length > 1 && i < audios[kit].length - 1 && !kit.includes("HH")) {
        // fade older if overlap dalam 350ms
        setTimeout(() => fadeOut(a, 120), 350);
      }
    });

    // cleanup
    audio.addEventListener("ended", () => {
      container.removeChild(audio);
      audios[kit] = audios[kit].filter((a) => a !== audio);
    });

    btn.style.transform = "scale(0.9)";
    setTimeout(() => (btn.style.transform = "scale(1)"), 100);
  };

  btn.addEventListener("click", playSound);
});

// keyboard event
window.addEventListener("keydown", (e) => {
  if (e.code === "AltLeft") {
    e.preventDefault();
    e.stopPropagation();
    const kit = "kick"; // misal lu mau jadikan Alt kiri = kick
    const btn = [...document.querySelectorAll(".btn")].find(b => b.innerHTML === kit);
    if (btn) btn.click();
  }

  const kit = keyMap[e.key.toLowerCase()];
  if (!kit) return;

  const btn = [...document.querySelectorAll(".btn")].find(b => b.innerHTML === kit);
  if (btn) btn.click();
});




// mouse (kick/snare)
window.addEventListener("mousedown", (e) => {
  const button = e.button === 0 ? "left" : e.button === 2 ? "right" : null;
  if (!button || activeHover.size) return;

  const kit = mouseMap[button];
  if (!kit) return;

  const btn = [...document.querySelectorAll(".btn")].find(b => b.innerHTML === kit);
  if (btn) btn.click();
});

window.addEventListener("contextmenu", (e) => e.preventDefault());
