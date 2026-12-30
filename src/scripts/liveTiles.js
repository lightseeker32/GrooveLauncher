// Live Clock and Calendar tiles
const style = document.createElement("style");
style.textContent = `
.live-face{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;
color:#fff;line-height:1.1;pointer-events:none;transform:rotateX(90deg);transition:transform .45s;overflow:hidden;white-space:nowrap}
.live-face.show{transform:rotateX(0)}
.live-face small{font-size:.5em}`;
document.head.appendChild(style);

function kind(tile) {
  const id = (tile.getAttribute("packageName") || "").toLowerCase();
  const title = (tile.getAttribute("title") || "").toLowerCase();
  if (/deskclock|clockpackage|\.clock/.test(id) || title === "clock") return "clock";
  if (/calendar/.test(id) || title === "calendar") return "calendar";
}

function update() {
  if (document.hidden) return;
  const now = new Date();
  const flipped = Math.floor(now.getTime() / 6000) % 2 === 0;
  document.querySelectorAll("div.groove-home-tile").forEach((tile) => {
    const type = kind(tile);
    const inner = tile.querySelector(".groove-home-inner-tile");
    if (!type || !inner) return;
    let face = inner.querySelector(".live-face");
    if (!face) {
      face = document.createElement("div");
      face.className = "live-face";
      face.append(document.createElement("span"), document.createElement("small"));
      if (getComputedStyle(inner).position === "static") inner.style.position = "relative";
      inner.appendChild(face);
    }
    const [big, small] = face.children;
    if (type === "clock") {
      big.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "");
      small.textContent = now.toLocaleDateString([], { weekday: "short" });
    } else {
      big.textContent = now.getDate();
      small.textContent = now.toLocaleDateString([], { weekday: "long" });
    }
    face.style.fontSize = tile.offsetWidth * 0.28 + "px";
    face.style.background = tile.style.backgroundColor || "var(--accent-color)";
    face.classList.toggle("show", flipped);
  });
}
setInterval(update, 1000);
