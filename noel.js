(function () {
  const STORAGE_KEY = 'cyd_noel_disabled';
  let isDisabled = localStorage.getItem(STORAGE_KEY) === 'true';

  const style = document.createElement('style');
  style.id = 'cyd-noel-style';
  style.textContent = `
    .cyd-nordic-dots {
      position: fixed;
      top: 6px;
      left: 0;
      width: 100%;
      pointer-events: none;
      z-index: 99998;
      display: flex;
      justify-content: center;
      gap: 22px;
      padding: 0 12px;
      transition: opacity 0.3s ease;
    }
    .cyd-nordic-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #be123c;
      opacity: 0.75;
      animation: cyd-nordic-shift 6s ease-in-out infinite;
    }
    .cyd-nordic-dot:nth-child(3n+2) {
      background: #15803d;
      animation-delay: -2s;
    }
    .cyd-nordic-dot:nth-child(3n) {
      background: #d97706;
      animation-delay: -4s;
    }
    @keyframes cyd-nordic-shift {
      0%, 100% { opacity: 0.4; transform: scale(0.92); }
      50% { opacity: 0.9; transform: scale(1.12); }
    }

    #cyd-noel-toggle {
      position: fixed;
      bottom: 16px;
      left: 16px;
      z-index: 99999;
      width: 34px;
      height: 34px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.14);
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(8px);
      color: #0f172a;
      font-size: 15px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12);
      transition: transform 0.2s ease, opacity 0.2s ease;
      opacity: 0.78;
    }
    #cyd-noel-toggle:hover { opacity: 1; transform: scale(1.06); }
    .cyd-noel-hidden { display: none !important; }
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.className = 'cyd-nordic-dots';
  const count = Math.min(36, Math.max(10, Math.floor(window.innerWidth / 44)));
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'cyd-nordic-dot';
    bar.appendChild(dot);
  }
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    if (isDisabled) return;
    bar.style.opacity = window.scrollY > 80 ? '0.2' : '1';
  }, { passive: true });

  const canvas = document.createElement('canvas');
  canvas.id = 'cyd-snow-canvas';
  Object.assign(canvas.style, {
    position: 'fixed', top: '0', left: '0', width: '100%', height: '100%',
    pointerEvents: 'none', zIndex: '99997'
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  const maxFlakes = width < 768 ? 28 : 55;
  const flakes = Array.from({ length: maxFlakes }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 1.4,
    d: Math.random() * maxFlakes,
    alpha: Math.random() * 0.45 + 0.35
  }));

  let angle = 0;
  let animationFrameId = null;

  function drawSnow() {
    if (isDisabled) return;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.shadowColor = 'rgba(14, 116, 144, 0.18)';
    ctx.shadowBlur = 3;
    for (let i = 0; i < maxFlakes; i++) {
      const f = flakes[i];
      ctx.beginPath();
      ctx.fillStyle = `rgba(79, 163, 227, ${f.alpha})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
      ctx.fill();
    }
    ctx.restore();
    updateSnow();
    animationFrameId = requestAnimationFrame(drawSnow);
  }

  function updateSnow() {
    angle += 0.007;
    for (let i = 0; i < maxFlakes; i++) {
      const f = flakes[i];
      f.y += Math.cos(angle + f.d) + 0.55 + f.r / 3.5;
      f.x += Math.sin(angle) * 0.65;
      if (f.x > width + 5 || f.x < -5 || f.y > height) {
        flakes[i] = { x: Math.random() * width, y: -10, r: f.r, d: f.d, alpha: f.alpha };
      }
    }
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const toggleBtn = document.createElement('button');
  toggleBtn.id = 'cyd-noel-toggle';
  toggleBtn.type = 'button';
  toggleBtn.title = 'Bật/Tắt hiệu ứng Giáng sinh';
  toggleBtn.innerHTML = '❄️';
  document.body.appendChild(toggleBtn);

  function applyState() {
    if (animationFrameId) { cancelAnimationFrame(animationFrameId); animationFrameId = null; }
    if (isDisabled) {
      bar.classList.add('cyd-noel-hidden');
      canvas.classList.add('cyd-noel-hidden');
      toggleBtn.style.filter = 'grayscale(100%)';
    } else {
      bar.classList.remove('cyd-noel-hidden');
      canvas.classList.remove('cyd-noel-hidden');
      toggleBtn.style.filter = 'none';
      drawSnow();
    }
  }

  toggleBtn.addEventListener('click', () => {
    isDisabled = !isDisabled;
    localStorage.setItem(STORAGE_KEY, isDisabled);
    applyState();
  });

  applyState();
})();
