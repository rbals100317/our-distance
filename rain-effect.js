/* The rain sits between the background and the character, outside the UI. */
(() => {
  const canvas = document.getElementById("rainEffect");
  const ctx = canvas?.getContext?.("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let drops = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let active = false;

  function makeDrop(y) {
    const depth = Math.random();
    return {x:Math.random() * (width + 160) - 80,y,depth};
  }

  function draw(seconds) {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < drops.length; i++) {
      let drop = drops[i];
      if (drop.y > height + 35 || drop.x > width + 25) {
        drop = drops[i] = makeDrop(-30);
      }
      const {depth} = drop;
      const length = 8 + depth * 19;
      const speed = 220 + depth * 500;
      drop.x += seconds * speed * .23;
      drop.y += seconds * speed;
      ctx.strokeStyle = `rgba(211,228,248,${.11 + depth * .29})`;
      ctx.lineWidth = .65 + depth * .72;
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - length * .23, drop.y - length);
      ctx.stroke();
    }
  }

  function resize() {
    if (!active) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(155, Math.max(32, Math.round(width * height / 8600)));
    drops = Array.from({length:count}, () => makeDrop(Math.random() * height));
    draw(0);
  }

  function tick(now) {
    const elapsed = now - last;
    if (elapsed >= 30) {
      draw(Math.min(elapsed, 75) / 1000);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (!active || document.hidden || reducedMotion.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function setRain(enabled) {
    if (active === enabled) return;
    active = enabled;
    canvas.classList.toggle("hidden", !active);
    if (active) resize();
    syncMotion();
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", syncMotion);
  reducedMotion.addEventListener("change", syncMotion);
  window.VN_SET_RAIN = setRain;
})();
