export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  // 【新增】判断：如果不是首页，直接退出，不显示中间的绿色进度条
  if (window.location.pathname !== '/') return;

  // 如果页面上已经存在旧的加载条，先把它删掉
  const existingScreen = document.getElementById('custom-loading-screen');
  if (existingScreen) {
    existingScreen.remove();
  }

  // 1. 创建加载层
  const loadingScreen = document.createElement('div');
  loadingScreen.id = 'custom-loading-screen';
  loadingScreen.innerHTML = `
    <div class="loading-content" style="display: flex; flex-direction: column; align-items: center; gap: 12px;">
      <div class="loading-progress-bg">
        <div class="loading-progress-bar" id="loading-bar"></div>
      </div>
      <div class="loading-text" id="loading-text">0%</div>
    </div>
  `;
  document.body.appendChild(loadingScreen);

  const loadingBar = document.getElementById('loading-bar');
  const loadingText = document.getElementById('loading-text');
  
  let progress = 0;
  const startTime = Date.now();
  const MIN_DURATION = 1200; 

  const interval = setInterval(() => {
    progress += Math.random() * 15; 
    if (progress > 95) progress = 95; 
    
    if (loadingBar) loadingBar.style.width = `${progress}%`;
    if (loadingText) loadingText.innerText = `${Math.floor(progress)}%`;
  }, 100);

  const forceFinish = setTimeout(() => {
    finishLoading();
  }, 3000);

  const finishLoading = () => {
    clearTimeout(forceFinish);
    clearInterval(interval);

    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, MIN_DURATION - elapsedTime);

    setTimeout(() => {
      if (loadingBar) loadingBar.style.width = '100%'; 
      if (loadingText) loadingText.innerText = '100%';
      
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        
        window.dispatchEvent(new Event('loadingScreenFinished'));

        setTimeout(() => {
          if (loadingScreen.parentNode) {
            loadingScreen.parentNode.removeChild(loadingScreen);
          }
        }, 500);
      }, 300);
    }, remainingTime);
  };

  if (document.readyState === 'complete') {
    finishLoading();
  } else {
    window.addEventListener('load', finishLoading);
  }
}