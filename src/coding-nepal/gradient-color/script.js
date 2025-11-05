const gradientBox = document.querySelector(".gradient-box");
const selectMenu = document.querySelector(".select-box select");
const inputsContainer = document.querySelector(".inputs");
const textarea = document.querySelector("textarea");
const refreshBtn = document.querySelector(".refresh");
const copyBtn = document.querySelector(".copy");
const addColorBtn = document.querySelector(".add-color");
const removeColorBtn = document.querySelector(".remove-color");

const saveGradient = (gradient, colors, direction) => {
  localStorage.setItem('lastGradient', JSON.stringify({ gradient, colors, direction }));
};

const loadGradient = () => {
  const data = localStorage.getItem('lastGradient');
  return data ? JSON.parse(data) : null;
};

const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`;
};

const updateColorInputs = (colors) => {
  inputsContainer.innerHTML = '';
  colors.forEach(color => {
    const input = document.createElement('input');
    input.type = 'color';
    input.value = color;
    input.addEventListener("input", () => generateGradient(false));
    inputsContainer.appendChild(input);
  });
};

const generateGradient = (isRandom) => {
  let colors = [...inputsContainer.querySelectorAll("input")].map(i => i.value);
  if (isRandom) {
    colors = colors.map(() => getRandomColor());
    updateColorInputs(colors);
  }
  const gradient = `linear-gradient(${selectMenu.value}, ${colors.join(", ")})`;
  gradientBox.style.background = gradient;
  textarea.value = `background: ${gradient};`;
  saveGradient(gradient, colors, selectMenu.value);
};

const copyCode = () => {
  navigator.clipboard.writeText(textarea.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => copyBtn.textContent = "Copy Code", 1500);
};

addColorBtn.addEventListener("click", () => {
  const newInput = document.createElement("input");
  newInput.type = "color";
  newInput.value = getRandomColor();
  newInput.addEventListener("input", () => generateGradient(false));
  inputsContainer.appendChild(newInput);
  generateGradient(false);
});

removeColorBtn.addEventListener("click", () => {
  const inputs = inputsContainer.querySelectorAll("input");
  if (inputs.length > 2) {
    inputs[inputs.length - 1].remove();
    generateGradient(false);
  }
});

selectMenu.addEventListener("change", () => generateGradient(false));
refreshBtn.addEventListener("click", () => generateGradient(true));
copyBtn.addEventListener("click", copyCode);

window.addEventListener('load', () => {
  const saved = loadGradient();
  if (saved) {
    updateColorInputs(saved.colors);
    gradientBox.style.background = saved.gradient;
    textarea.value = `background: ${saved.gradient};`;
    selectMenu.value = saved.direction;
  } else {
    updateColorInputs(["#5665E9", "#A271F8"]);
    generateGradient(true);
  }
});
