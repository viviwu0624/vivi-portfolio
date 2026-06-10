const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
    }
  }
}, { threshold: 0.12 });

document.querySelectorAll(".work-feature, .work-card, .process-item").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(22px)";
  el.style.transition = "opacity .55s ease, transform .55s ease";
  observer.observe(el);
});

const style = document.createElement("style");
style.textContent = ".is-visible{opacity:1!important;transform:none!important}";
document.head.append(style);

let pointerFrame = null;
let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;

function updatePointerVars() {
  document.body.style.setProperty("--mouse-x", `${pointerX}px`);
  document.body.style.setProperty("--mouse-y", `${pointerY}px`);
  pointerFrame = null;
}

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;

  if (!pointerFrame) {
    pointerFrame = window.requestAnimationFrame(updatePointerVars);
  }
}, { passive: true });
