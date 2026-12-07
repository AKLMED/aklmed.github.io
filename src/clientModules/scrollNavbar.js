export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  const handleScroll = () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // 检查当前是不是首页（即是不是包含 heroContainer）
    const isHomepage = !!document.querySelector('header[class*="heroContainer"]');
    
    // 如果是首页，才执行导航栏的样式切换
    if (isHomepage) {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    } else {
      // 如果不是首页，确保清掉之前遗留的类名，保持默认样式
      navbar.classList.remove('navbar-scrolled');
    }
  };

  // 页面刚加载时先执行一次，避免刷新页面时状态错乱
  handleScroll();

  // 监听滚动事件
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 页面切换时清理监听器
  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}