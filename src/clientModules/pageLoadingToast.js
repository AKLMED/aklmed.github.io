let toastTimeout = null;
let removeTimeout = null;

// 用于记录某个资源是否已经弹过窗，防止无限刷新报错
const reportedErrors = new Set();

export function onRouteDidUpdate() {
  if (typeof window === 'undefined') return;

  // 监听全局资源加载错误
  window.addEventListener('error', (event) => {
    const target = event.target;
    
    // 判断是否为脚本/样式/图片加载失败
    if (target && (target.tagName === 'SCRIPT' || target.tagName === 'LINK' || target.tagName === 'IMG')) {
      // 避免重复弹出同一个文件的错误
      if (reportedErrors.has(target.src || target.href)) return;
      reportedErrors.add(target.src || target.href);

      const failedUrl = target.src || target.href || '未知资源';
      const resourceType = target.tagName === 'SCRIPT' ? 'JS 脚本' : target.tagName === 'LINK' ? 'CSS 样式' : '图片资源';
      
      showErrorToast(`加载 ${resourceType} 失败`, `无法获取: ${failedUrl}`);
    }
  }, true); // 使用捕获阶段才能捕获到资源加载错误
}

// 显示弹窗的方法
export function showErrorToast(titleText, messageText) {
  let toast = document.getElementById('custom-loading-toast');
  
  if (toastTimeout) clearTimeout(toastTimeout);
  if (removeTimeout) clearTimeout(removeTimeout);

  // 如果不存在，创建新的弹窗
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'custom-loading-toast';
    toast.innerHTML = `
      <div class="toast-content">
        <div class="toast-header">
          <div class="toast-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          </div>
          <div class="toast-title" id="toast-title">ERROR: FORBIDDEN</div>
          <button class="toast-close">&times;</button>
        </div>
        <div class="toast-message" id="toast-message">You are not online on the Wynncraft network [WAPI19]</div>
      </div>
      <div class="toast-progress-bar" id="toast-progress"></div>
    `;
    
    document.body.appendChild(toast);

    // 关闭按钮逻辑
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
      closeToast(toast);
    });
  }

  // 更新标题和文案
  document.getElementById('toast-title').innerText = titleText;
  document.getElementById('toast-message').innerText = messageText;

  // 重置进度条
  const progressBar = document.getElementById('toast-progress');
  if (progressBar) {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    void progressBar.offsetWidth; 
    // 把进度条改短一点，加载失败通常不需要 3 秒
    progressBar.style.transition = 'width 2s linear'; 
    setTimeout(() => { progressBar.style.width = '100%'; }, 50);
  }

  // // 自动关闭定时器
  // toastTimeout = setTimeout(() => {
  //   closeToast(toast);
  // }, 2000);
}

// 关闭动画函数
function closeToast(toast) {
  if (!toast) return;
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(20px)';
  
  removeTimeout = setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 400);
}