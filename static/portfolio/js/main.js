(() => {
  const hero = document.getElementById("hero");
  const stack = hero.querySelector(".stack");
  const lens = stack.querySelector(".lens");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const setLens = (x, y, r) => {
    lens.style.setProperty("--x", x + "px");
    lens.style.setProperty("--y", y + "px");
    lens.style.setProperty("--r", r + "px");
  };
  const radius = () => Math.min(150, Math.max(90, innerWidth * 0.14));

  if (fine && !calm) {
    let r = 0, tr = 0, cx = 0, cy = 0, tx = 0, ty = 0;
    stack.addEventListener("pointermove", e => {
      const b = stack.getBoundingClientRect();
      tx = e.clientX - b.left; ty = e.clientY - b.top; tr = radius();
    });
    stack.addEventListener("pointerleave", () => (tr = 0));
    (function loop() {            // eased follow = the "morph" feel
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; r += (tr - r) * 0.14;
      setLens(cx, cy, r);
      requestAnimationFrame(loop);
    })();
  } else {                        // touch / reduced motion: lens drifts on its own
    const b = () => stack.getBoundingClientRect();
    const step = t => {
      const { width: w, height: h } = b();
      setLens(w / 2 + Math.sin(t / 1400) * w * 0.3, h / 2 + Math.cos(t / 1900) * h * 0.25, radius() * 0.8);
      if (!calm) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  if (!calm && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".wrap, .hero-aside");
    targets.forEach(target => target.classList.add("reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    targets.forEach(target => observer.observe(target));
  }
})();
