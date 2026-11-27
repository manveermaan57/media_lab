// Edit this list to add your real practicals
const practicals = [
  { title: "Image Editing", desc: "Basic photo manipulation and retouching." },
  { title: "Logo Design", desc: "Vector logo creation using design tools." },
  { title: "Audio Editing", desc: "Trimming, mixing and effects on audio clips." },
  { title: "Video Editing", desc: "Cutting, transitions and exporting video." },
  { title: "2D Animation", desc: "Frame-by-frame and tweened animation." },
  { title: "Web Page Design", desc: "A simple multimedia web page." }
];

const grid = document.getElementById("practical-grid");

practicals.forEach((p, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <span class="num">PRACTICAL ${String(i + 1).padStart(2, "0")}</span>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
  `;
  grid.appendChild(card);
});
