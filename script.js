// スクロールでナビの背景を濃くする
const topNav = document.querySelector('.top-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    topNav.style.background = 'rgba(10,10,10,0.97)';
  } else {
    topNav.style.background = 'linear-gradient(to bottom, rgba(10,10,10,0.95), transparent)';
  }
});

// リンクカードのホバーエフェクト（タッチデバイス対応）
document.querySelectorAll('.link-card').forEach(card => {
  card.addEventListener('touchstart', () => card.classList.add('touch-active'), { passive: true });
  card.addEventListener('touchend', () => {
    setTimeout(() => card.classList.remove('touch-active'), 150);
  });
});

// スクロールインジケータクリックでリンクセクションへ
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
  document.querySelector('.links-section')?.scrollIntoView({ behavior: 'smooth' });
});

// スクロール登場アニメーション
const revealTargets = [
  ...document.querySelectorAll('.link-card'),
  document.querySelector('.about-card'),
  document.querySelector('.slogan-section'),
];

revealTargets.forEach((el, i) => {
  if (!el) return;
  el.classList.add('reveal');
  el.style.transitionDelay = `${i * 60}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => { if (el) observer.observe(el); });
