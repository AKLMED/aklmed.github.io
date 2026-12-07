export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  setTimeout(() => {
    if (document.querySelector('.navbar-custom-image-btn')) return;

    const rightContainer = document.querySelector('.navbar__items--right');
    if (!rightContainer) return;

    const btn = document.createElement('a');
    btn.href = 'https://afdian.com/a/geyino'; // 你的链接
    btn.className = 'navbar-custom-image-btn';
    btn.innerHTML = `
      <span class="custom-btn-inner">
        <span class="btn-text-top">星布谷地</span>
        <span class="btn-text-bottom">创作者计划</span>
      </span>
    `;

    // 【新增】拦截触摸和点击事件，阻止冒泡到搜索框
    btn.addEventListener('touchstart', (e) => {
      e.stopPropagation();
    }, { passive: true });
    
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    rightContainer.appendChild(btn);
  }, 100);
}