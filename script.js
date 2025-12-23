let filters = {
  brightness: { value: 100, min: 0, max: 200, unit: "%" },
  contrast: { value: 100, min: 0, max: 200, unit: "%" },
  saturation: { value: 100, min: 0, max: 200, unit: "%" },
  hueRotation: { value: 0, min: 0, max: 350, unit: "deg" },
  blur: { value: 0, min: 0, max: 20, unit: "px" },
  grayscale: { value: 0, min: 0, max: 110, unit: "%" },
  sepia: { value: 0, min: 0, max: 100, unit: "%" },
  opacity: { value: 100, min: 0, max: 100, unit: "%" },
  invert: { value: 0, min: 0, max: 100, unit: "%" },
};

const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-button");
const presetsContainer = document.querySelector(".presets");
const filtersContainer = document.querySelector(".filters");
const imagePlaceholder = document.querySelector(".placeholder");


let image = null;

/* ---------------- FILTER UI ---------------- */
function createFilterElement(name, value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const p = document.createElement("p");
  p.innerText = name;

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;

  input.addEventListener("input", () => {
    filters[name].value = input.value;
    applyFilters();
  });

  div.append(p, input);
  return div;
}

function createFilters() {
  filtersContainer.innerHTML = "";
  Object.keys(filters).forEach(key => {
    filtersContainer.appendChild(
      createFilterElement(
        key,
        filters[key].value,
        filters[key].min,
        filters[key].max
      )
    );
  });
}

createFilters();

/* ---------------- IMAGE LOAD ---------------- */
imgInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const imagePlaceholder = document.querySelector(".placeholder");
  imageCanvas.style.display = "block";
  imagePlaceholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    applyFilters();
  };
});


/* ---------------- APPLY FILTERS ---------------- */
function applyFilters() {
  if (!image) return;

  canvasCtx.filter = `
    brightness(${filters.brightness.value}%)
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturation.value}%)
    hue-rotate(${filters.hueRotation.value}deg)
    blur(${filters.blur.value}px)
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.sepia.value}%)
    invert(${filters.invert.value}%)
    opacity(${filters.opacity.value}%)
  `;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
  canvasCtx.drawImage(image, 0, 0);
}

/* ---------------- RESET ---------------- */
resetButton.addEventListener("click", () => {
  Object.keys(filters).forEach(key => {
    filters[key].value =
      ["brightness", "contrast", "saturation", "opacity"].includes(key)
        ? 100
        : 0;
  });
  createFilters();
  applyFilters();
});

/* ---------------- DOWNLOAD ---------------- */
downloadButton.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL("image/png");
  link.click();
});

/* ---------------- PRESETS ---------------- */
const presets = {
  normal: { brightness: 100, contrast: 100, saturation: 100, hueRotation: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100 },
  drama: { brightness: 110, contrast: 150, saturation: 140, hueRotation: 0, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100 },
  vintage: { brightness: 105, contrast: 90, saturation: 80, hueRotation: -10, blur: 0, grayscale: 10, sepia: 40, invert: 0, opacity: 100 },
  oldSchool: { brightness: 95, contrast: 120, saturation: 60, hueRotation: 0, blur: 0, grayscale: 30, sepia: 60, invert: 0, opacity: 100 },
  blackWhite: { brightness: 100, contrast: 130, saturation: 0, hueRotation: 0, blur: 0, grayscale: 100, sepia: 0, invert: 0, opacity: 100 },
  cool: { brightness: 100, contrast: 110, saturation: 120, hueRotation: 20, blur: 0, grayscale: 0, sepia: 0, invert: 0, opacity: 100 },
  warm: { brightness: 110, contrast: 105, saturation: 130, hueRotation: -15, blur: 0, grayscale: 0, sepia: 20, invert: 0, opacity: 100 }
};

/* ---------------- PRESET BUTTONS ---------------- */
Object.keys(presets).forEach(presetName => {
  const btn = document.createElement("button");
  btn.classList.add("btn");
  btn.innerText = presetName;

  btn.addEventListener("click", () => {
    Object.keys(presets[presetName]).forEach(key => {
      filters[key].value = presets[presetName][key];
    });
    createFilters();
    applyFilters();
  });

  presetsContainer.appendChild(btn);
});
