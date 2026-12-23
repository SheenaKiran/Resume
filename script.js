// mobile nav
  document.querySelectorAll('a[href$="Resume.pdf"], a[href*="Resume.pdf?"]').forEach(link => {
    link.addEventListener('click', () => {
      link.href = `Resume.pdf?download=${Date.now()}`;
      link.setAttribute('download', 'Sheena-N-Resume.pdf');
    });
  });

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // research tabs
  const tabBtns = document.querySelectorAll('.tabbar button');
  const panels = document.querySelectorAll('.pub-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.querySelector(`.pub-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
    });
  });

  // network topology hero animation
  const canvas = document.getElementById('netCanvas');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let W, H, nodes = [];
    const NODE_COUNT = 46;
    const LINK_DIST = 130;

    function resize(){
      W = canvas.width = canvas.offsetWidth * devicePixelRatio;
      H = canvas.height = canvas.offsetHeight * devicePixelRatio;
    }
    function init(){
      resize();
      nodes = Array.from({length: NODE_COUNT}, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
        r: (Math.random() * 1.4 + 0.8) * devicePixelRatio
      }));
    }
    function tick(){
      ctx.clearRect(0,0,W,H);
      for (const n of nodes){
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }
      const dist = LINK_DIST * devicePixelRatio;
      for (let i=0;i<nodes.length;i++){
        for (let j=i+1;j<nodes.length;j++){
          const a = nodes[i], b = nodes[j];
          const dx = a.x-b.x, dy = a.y-b.y;
          const d = Math.sqrt(dx*dx+dy*dy);
          if (d < dist){
            ctx.strokeStyle = `rgba(47,191,143,${(1 - d/dist) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes){
        ctx.fillStyle = 'rgba(234,240,236,0.75)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI*2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    window.addEventListener('resize', () => { resize(); });
    init();
    tick();
  }
