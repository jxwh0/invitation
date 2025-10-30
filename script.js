// script.js for envelope open + page transitions + navigation buttons

document.addEventListener("DOMContentLoaded", () => {
  const env = document.getElementById("envelope");
  if (env) {
    env.addEventListener("click", openEnvelope);
    env.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openEnvelope();
    });
  }

  // small fade effect on each page when loaded
  document.body.classList.add("fade-in");
});

function openEnvelope() {
  const env = document.getElementById("envelope");
  if (!env) return;
  // add open class to animate flap and lift body
  env.classList.add("open");

  // optional light sound (commented out - user may enable)
  // let audio = new Audio('open-sound.mp3'); audio.play();

  // after animation complete, go to page2
  setTimeout(() => {
    // smooth page transition
    window.location.href = "page2.html";
  }, 900); // match CSS transition time
}

// helper for nav buttons
function goPage(path) {
  // gentle fade-out before navigating
  document.body.style.transition = "opacity 420ms ease";
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location.href = path;
  }, 420);
}

// small fade-in CSS (applied via JS)
(function addFadeStyles() {
  const style = document.createElement("style");
  style.innerHTML = `
    .fade-in{ opacity:0; animation:fadeInPage 420ms ease forwards; }
    @keyframes fadeInPage { to { opacity:1 } }
  `;
  document.head.appendChild(style);
})();
