let yesSize = 18;
let noSize = 16;

function showStats() {
  document.getElementById("stats").classList.remove("hidden");
  document.getElementById("advancedBtn").style.display = "none";

  // switch to love mode
  const container = document.getElementById("container");
  container.classList.remove("football-mode");
  container.classList.add("love-mode");

  document.body.style.background =
    "linear-gradient(135deg, #ffdde1, #ee9ca7)";
}

function showFinal() {
  document.getElementById("final").classList.remove("hidden");
  document.getElementById("moreBtn").style.display = "none";
}

function makeYesBigger() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  yesSize += 8;
  yesBtn.style.fontSize = yesSize + "px";
  yesBtn.style.padding = yesSize / 2 + "px";

  noSize -= 2;
  if (noSize > 6) {
    noBtn.style.fontSize = noSize + "px";
  } else {
    noBtn.style.opacity = "0.4";
  }

  noBtn.style.transform = "rotate(-5deg)";
  setTimeout(() => noBtn.style.transform = "rotate(5deg)", 100);
  setTimeout(() => noBtn.style.transform = "rotate(0deg)", 200);
}

function sayYes() {
  document.getElementById("container").style.display = "none";
  document.getElementById("celebration").classList.remove("hidden");
  startConfetti();
}

/* confetti + hearts */
function startConfetti() {
  for (let i = 0; i < 150; i++) {
    const piece = document.createElement("div");
    piece.style.position = "fixed";
    piece.style.width = "8px";
    piece.style.height = "8px";
    piece.style.background =
      Math.random() > 0.5 ? "💗" : "🎉";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.top = "-10px";
    piece.style.animation = "fall 3s linear infinite";
    document.body.appendChild(piece);
  }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  to { transform: translateY(110vh) rotate(360deg); }
}
`;
document.head.appendChild(style);
