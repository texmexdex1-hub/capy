const grassData = {
  bermuda: {
    name: "Bermudagrass",
    summary:
      "Bermudagrass thrives in heat, spreads through stolons and rhizomes, and can knit itself into dense mats that crowd out seedlings and low native plants.",
    spread: "Runners, rhizomes, fragments, seed",
    risk: "High in sunny disturbed areas",
    better:
      "Use defined native beds, repeated removal, and strong edging before introducing little bluestem, sideoats grama, or Gulf muhly."
  },
  torpedo: {
    name: "Torpedograss",
    summary:
      "Torpedograss is especially troublesome near ditches, ponds, bayous, and wet soils. Its pointed rhizomes move aggressively through mud and water edges.",
    spread: "Rhizomes and moving water",
    risk: "High around wetlands and drainage",
    better:
      "Replace wet edges with rushes, sedges, switchgrass, eastern gamagrass, and other water-tolerant natives after control."
  },
  johnson: {
    name: "Johnsongrass",
    summary:
      "Johnsongrass is a tall introduced grass that seeds heavily and regrows from rhizomes, letting it dominate roadsides, vacant lots, and prairie remnants.",
    spread: "Seed and rhizomes",
    risk: "High in open disturbed soil",
    better:
      "Prevent seed set, exhaust rhizomes, then replant with dense native competition such as Indiangrass, switchgrass, and diverse wildflowers."
  },
  bahia: {
    name: "Bahiagrass",
    summary:
      "Bahiagrass is widely used for turf and pasture, but low-diversity stands provide limited habitat and can displace richer native ground-layer communities.",
    spread: "Seed and creeping growth",
    risk: "Moderate where it escapes management",
    better:
      "Keep necessary turf areas compact and transition low-use sections into native meadow strips, rain gardens, or prairie pockets."
  }
};

const profile = document.querySelector("#grassProfile");
const grassButtons = document.querySelectorAll(".grass-card");
const slider = document.querySelector("#nativeSlider");
const nativePercent = document.querySelector("#nativePercent");
const habitatMeter = document.querySelector("#habitatMeter");
const waterMeter = document.querySelector("#waterMeter");
const erosionMeter = document.querySelector("#erosionMeter");
const mowMeter = document.querySelector("#mowMeter");
const labNarrative = document.querySelector("#labNarrative");
const quizResult = document.querySelector("#quizResult");
const cursorGlow = document.querySelector(".cursor-glow");

function renderGrassProfile(key) {
  const grass = grassData[key];

  profile.innerHTML = `
    <div class="profile-badge" aria-hidden="true"><span>${grass.name}</span></div>
    <div>
      <p class="eyebrow">Selected species profile</p>
      <h3>${grass.name}</h3>
      <p>${grass.summary}</p>
      <div class="profile-list">
        <div><b>How it spreads</b><span>${grass.spread}</span></div>
        <div><b>Local concern</b><span>${grass.risk}</span></div>
        <div><b>Native-minded response</b><span>${grass.better}</span></div>
      </div>
    </div>
  `;
}

function updateLab() {
  const native = Number(slider.value);
  const turf = 100 - native;
  const habitat = Math.min(100, 12 + native * 0.88);
  const water = Math.min(100, 20 + native * 0.72);
  const erosion = Math.min(100, 24 + native * 0.68);
  const mowing = Math.max(12, 95 - native * 0.75);

  nativePercent.textContent = `${native}%`;
  habitatMeter.style.width = `${habitat}%`;
  waterMeter.style.width = `${water}%`;
  erosionMeter.style.width = `${erosion}%`;
  mowMeter.style.width = `${mowing}%`;

  if (native < 25) {
    labNarrative.textContent = `At ${turf}% turf, the yard still behaves like a simplified grass crop: low habitat variety, shallow root function, and high mowing pressure.`;
  } else if (native < 65) {
    labNarrative.textContent =
      "This mixed yard keeps usable lawn while adding enough native structure to slow runoff, shelter insects, and create visible seasonal texture.";
  } else {
    labNarrative.textContent =
      "A native-rich yard starts acting like green infrastructure: more roots, more cover, more seed, less runoff, and less weekend mower worship.";
  }
}

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

grassButtons.forEach(button => {
  button.addEventListener("click", () => {
    grassButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderGrassProfile(button.dataset.grass);
  });
});

slider.addEventListener("input", updateLab);

document.querySelectorAll(".quiz-options button").forEach(button => {
  button.addEventListener("click", () => {
    const isRight = button.dataset.answer === "right";
    quizResult.textContent = isRight
      ? "Correct. Native grasses plus wildflowers add food, shelter, roots, and seasonal diversity."
      : "Not quite. More inputs or hardscape usually reduce habitat value; native plant diversity does the heavy lifting.";
  });
});

window.addEventListener("pointermove", event => {
  cursorGlow.style.setProperty("--x", `${event.clientX}px`);
  cursorGlow.style.setProperty("--y", `${event.clientY}px`);
});

renderGrassProfile("bermuda");
updateLab();
