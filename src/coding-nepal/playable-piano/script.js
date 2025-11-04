const pianoKeys = document.querySelectorAll(".piano-keys .key");
const volumeSlider = document.querySelector(".volume-slider input");
const keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [];
let currentVolume = 0.5;
let activeAudios = {}; // untuk simpan audio yang sedang sustain
let activeKeys = {}; // catat key yang sedang ditekan

const playTune = (key, sustain = false) => {
    // Cegah double-play kalau sustain aktif
    if (sustain && activeAudios[key]) return;
    if (activeKeys[key]) return;
    activeKeys[key] = true;

    const audio = new Audio(`tunes/${key}.wav`);
    audio.volume = currentVolume;
    audio.play();

    activeAudios[key] = audio;

    const clickedKey = document.querySelector(`[data-key="${key}"]`);
    clickedKey.classList.add("active");

    audio.addEventListener("ended", () => {
        if (!activeKeys[key]) return;
        clickedKey.classList.remove("active");
        delete activeKeys[key];
    })
};

const stopTune = (key) => {
    const audio = activeAudios[key];
    if (!audio) return;

    fadeOut(audio, 568);
    delete activeAudios[key];
    
    // matikan sustain
    if (activeKeys[key]) {
        delete activeKeys[key];
    }

    const clickedKey = document.querySelector(`[data-key="${key}"]`);
    if (clickedKey) clickedKey.classList.remove("active");
};

// efek fade out biar lembut
const fadeOut = (audio, duration = 432) => {
    if (!audio || audio.paused) return;
    const step = 0.042;
    const interval = setInterval(() => {
        audio.volume -= step;
        if (audio.volume <= 0) {
            clearInterval(interval);
            audio.pause();
            audio.currentTime = 0;
        }
    }, duration / (1 / step));
};

pianoKeys.forEach((key) => {
    allKeys.push(key.dataset.key);
    key.addEventListener("mousedown", () => playTune(key.dataset.key, true));
    key.addEventListener("mouseup", () => stopTune(key.dataset.key));
    key.addEventListener("mouseleave", () => stopTune(key.dataset.key)); // kalau mouse keluar tombol
});

document.addEventListener("keydown", (e) => {
    if (allKeys.includes(e.key) && !e.repeat) {
        playTune(e.key, true);
    }
});

document.addEventListener("keyup", (e) => {
    if (allKeys.includes(e.key)) {
        stopTune(e.key);
    }
});

const showHideKeys = () => {
    pianoKeys.forEach((key) => key.classList.toggle("hide"));
};

const handleVolume = (e) => {
    currentVolume = e.target.value;
};

volumeSlider.addEventListener("input", handleVolume);
keysCheckbox.addEventListener("click", showHideKeys);
