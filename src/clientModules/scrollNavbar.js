export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let scrollTimeout;

  const handleScroll = () => {
    // 1. 只要检测到滚动，立即隐藏导航栏
    navbar.classList.add('nav-hidden');

    // 2. 每次滚动时，清除之前的定时器
    clearTimeout(scrollTimeout);

    // 3. 设置一个新的定时器：如果 500 毫秒内没有再次滚动，说明滚动停止了
    scrollTimeout = setTimeout(() => {
      // 滚动停止，显示导航栏
      navbar.classList.remove('nav-hidden');
    }, 500); // 500 毫秒（0.5秒）没动静就弹出，你可以改成 800 或 1000
  };

  // 监听滚动事件
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 路由切换时清理监听器
  return () => {
    window.removeEventListener('scroll', handleScroll);
    clearTimeout(scrollTimeout);
  };
}