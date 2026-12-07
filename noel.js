(function () {
  const STORAGE_KEY = 'cyd_noel_disabled';
  let isDisabled = localStorage.getItem(STORAGE_KEY) === 'true';

  const style = document.createElement('style');
  style.id = 'cyd-noel-style';
  style.textContent = `
    .cyd-festive-wrap {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 44px;
      pointer-events: none;
      z-index: 99998;
      overflow: hidden;
      transition: opacity 0.3s ease;
    }
    .cyd-festive-svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 28px;
      display: block;
    }
    .cyd-festive-item {
      position: absolute;
      width: 7px;
      height: 9px;
      margin-left: -3.5px;
      border-radius: 50%;
      background: #e11d48;
      box-shadow: 0 0 6px rgba(225, 29, 72, 0.45);
      animation: cyd-festive-pulse 2.5s ease-in-out infinite;
    }
    .cyd-festive-item.green {
      background: #16a34a;
      box-shadow: 0 0 6px rgba(22, 163, 74, 0.45);
      animation-delay: 0.7s;
    }
    .cyd-festive-item.gold {
      background: #eab308;
      box-shadow: 0 0 6px rgba(234, 179, 8, 0.45);
      animation-delay: 1.4s;
    }
    .cyd-festive-star {
      position: absolute;
      margin-left: -5.5px;
      margin-top: -3px;
      font-size: 11px;
      line-height: 1;
      color: #f59e0b;
      text-shadow: 0 0 6px rgba(245, 158, 11, 0.45);
      animation: cyd-festive-pulse 3.2s ease-in-out infinite;
    }
    .cyd-festive-tree {
      position: absolute;
      margin-left: -7px;
      margin-top: -1px;
      width: 14px;
      height: 18px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 2px 4px rgba(20, 83, 45, 0.25));
      animation: cyd-tree-sway 3.6s ease-in-out infinite;
      transform-origin: top center;
    }
    .cyd-festive-tree svg {
      width: 14px;
      height: 18px;
      display: block;
    }
    @keyframes cyd-festive-pulse {
      0%, 100% { opacity: 0.55; transform: scale(0.95); }
      50% { opacity: 1; transform: scale(1.1); }
    }
    @keyframes cyd-tree-sway {
      0%, 100% { transform: rotate(-2.5deg); }
      50% { transform: rotate(2.5deg); }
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

  const treeSvg = `
    <svg viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="8" y1="0" x2="8" y2="3" stroke="#94a3b8" stroke-width="1.2"/>
      <polygon points="8,2.5 3.5,8.5 12.5,8.5" fill="#15803d"/>
      <polygon points="8,6.5 2.5,13 13.5,13" fill="#166534"/>
      <polygon points="8,10.5 1.8,17 14.2,17" fill="#14532d"/>
      <rect x="6.5" y="17" width="3" height="2.5" rx="0.6" fill="#78350f"/>
      <circle cx="8" cy="7.5" r="1" fill="#fbbf24"/>
      <circle cx="6" cy="12" r="0.9" fill="#fb7185"/>
      <circle cx="10.2" cy="15.2" r="0.9" fill="#fde047"/>
    </svg>
  `;

  const wrap = document.createElement('div');
  wrap.className = 'cyd-festive-wrap';
  document.body.appendChild(wrap);

  function renderFestiveGarland() {
    const w = window.innerWidth;
    const spanWidth = w < 768 ? 130 : 190; // Độ rộng mỗi nhịp võng
    const spans = Math.max(2, Math.ceil(w / spanWidth));
    const step = w / spans;
    const topY = 2;
    const sagY = 20; // Độ võng xuống ở giữa mỗi đoạn

    // Vẽ đường dây cong nhiều nhịp bằng SVG Quadratic Bezier
    let d = `M 0 ${topY}`;
    for (let s = 0; s < spans; s++) {
      const x1 = s * step;
      const x2 = (s + 1) * step;
      const cx = (x1 + x2) / 2;
      d += ` Q ${cx.toFixed(1)} ${sagY} ${x2.toFixed(1)} ${topY}`;
    }

    wrap.innerHTML = `
      <svg class="cyd-festive-svg" viewBox="0 0 ${w} 28" preserveAspectRatio="none">
        <path d="${d}" fill="none" stroke="rgba(148, 163, 184, 0.5)" stroke-width="1.25" />
      </svg>
    `;

    // Tính tọa độ Y chính xác trên đường cong Bezier tại vị trí X
    function getWireY(x) {
      const s = Math.min(spans - 1, Math.max(0, Math.floor(x / step)));
      const x1 = s * step;
      const t = (x - x1) / step;
      return (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * sagY + t * t * topY;
    }

    const count = Math.min(36, Math.max(10, Math.floor(w / 44)));
    const colors = ['red', 'green', 'gold'];

    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count) * w;
      const y = getWireY(x);

      if (i > 0 && i % 8 === 0) {
        const tree = document.createElement('span');
        tree.className = 'cyd-festive-tree';
        tree.style.left = `${x.toFixed(1)}px`;
        tree.style.top = `${y.toFixed(1)}px`;
        tree.innerHTML = treeSvg;
        wrap.appendChild(tree);
      } else if (i > 0 && i % 4 === 0) {
        const star = document.createElement('span');
        star.className = 'cyd-festive-star';
        star.style.left = `${x.toFixed(1)}px`;
        star.style.top = `${y.toFixed(1)}px`;
        star.textContent = '✦';
        wrap.appendChild(star);
      } else {
        const bulb = document.createElement('span');
        bulb.className = `cyd-festive-item ${colors[i % colors.length]}`;
        bulb.style.left = `${x.toFixed(1)}px`;
        bulb.style.top = `${(y + 1).toFixed(1)}px`;
        wrap.appendChild(bulb);
      }
    }
  }

  renderFestiveGarland();

  window.addEventListener('scroll', () => {
    if (isDisabled) return;
    wrap.style.opacity = window.scrollY > 80 ? '0.25' : '1';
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
    r: Math.random() * 2.3 + 1.5,
    d: Math.random() * maxFlakes,
    alpha: Math.random() * 0.4 + 0.45
  }));

  let angle = 0;
  let animationFrameId = null;

  function drawSnow() {
    if (isDisabled) return;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.shadowColor = 'rgba(100, 116, 139, 0.28)';
    ctx.shadowBlur = 2.5;
    for (let i = 0; i < maxFlakes; i++) {
      const f = flakes[i];
      ctx.beginPath();
      ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
      ctx.strokeStyle = `rgba(148, 163, 184, ${f.alpha * 0.55})`;
      ctx.lineWidth = 0.7;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
      ctx.fill();
      ctx.stroke();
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
    renderFestiveGarland();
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
      wrap.classList.add('cyd-noel-hidden');
      canvas.classList.add('cyd-noel-hidden');
      toggleBtn.style.filter = 'grayscale(100%)';
    } else {
      wrap.classList.remove('cyd-noel-hidden');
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
