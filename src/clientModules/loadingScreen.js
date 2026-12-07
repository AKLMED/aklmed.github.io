export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  if (document.getElementById('custom-loading-screen')) return;

  const loadingScreen = document.createElement('div');
  loadingScreen.id = 'custom-loading-screen';
  loadingScreen.innerHTML = `
    <div class="loading-content">
      <div class="loading-progress-bg">
        <div class="loading-progress-bar" id="loading-bar"></div>
      </div>
    </div>
  `;
  document.body.appendChild(loadingScreen);

  const loadingBar = document.getElementById('loading-bar');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15; 
    if (progress > 90) {
      progress = 90; 
      clearInterval(interval);
    }
    if (loadingBar) {
      loadingBar.style.width = `${progress}%`;
    }
  }, 150);

  window.addEventListener('load', () => {
    clearInterval(interval);
    if (loadingBar) {
      loadingBar.style.width = '100%'; 
    }
    
    setTimeout(() => {
      loadingScreen.style.opacity = '0';
      loadingScreen.style.visibility = 'hidden';
      
      setTimeout(() => {
        loadingScreen.remove();
      }, 500);
    }, 500);
  });
}