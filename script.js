const photos = [
  { id: 10, cat: "nature", title: "Forest Horizon" },
  { id: 20, cat: "objects", title: "Creative Desk" },
  { id: 30, cat: "objects", title: "Vintage Mug" },
  { id: 40, cat: "objects", title: "Quiet Whiskers" },
  { id: 50, cat: "nature", title: "Harbour Light" },
  { id: 60, cat: "city", title: "Modern Workspace" }
];

const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
let category = "all";
let tone = "none";
let visible = [];
let current = 0;

function url(id, w, h) {
  return `https://picsum.photos/id/${id}/${w}/${h}`;
}

function render() {
  visible = photos.filter(p => category === "all" || p.cat === category);
  gallery.innerHTML = "";
  visible.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = i * 80 + "ms";
    card.innerHTML = `<img src="${url(p.id, 600, 400)}" alt="${p.title}" class="${tone}"><span>${p.title}</span>`;
    card.addEventListener("click", () => openModal(i));
    gallery.appendChild(card);
  });
}

function openModal(i) {
  current = (i + visible.length) % visible.length;
  const p = visible[current];
  modalImg.src = url(p.id, 1200, 800);
  modalImg.alt = p.title;
  modalImg.className = tone;
  document.getElementById("modal-cat").textContent = p.cat;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("count").textContent = `${current + 1} / ${visible.length}`;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

function setupChips(boxId, attr, onPick) {
  document.querySelectorAll(`#${boxId} button`).forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(`#${boxId} button`).forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      onPick(btn.dataset[attr]);
    });
  });
}

setupChips("cats", "cat", value => { category = value; render(); });
setupChips("tones", "tone", value => { tone = value; render(); });

document.getElementById("close").addEventListener("click", closeModal);
document.getElementById("prev").addEventListener("click", () => openModal(current - 1));
document.getElementById("next").addEventListener("click", () => openModal(current + 1));
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

document.addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") openModal(current + 1);
  if (e.key === "ArrowLeft") openModal(current - 1);
});

render();