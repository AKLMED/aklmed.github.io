import React, { useEffect, useRef } from 'react';
import SearchBar from '@theme-original/SearchBar';

export default function SearchBarWrapper(props) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    // 检查屏幕宽度（防止在电脑端运行）
    const isMobile = () => window.innerWidth <= 996;

    const timer = setTimeout(() => {
      const input = wrapperRef.current?.querySelector('input');
      const customBtn = document.querySelector('.navbar-custom-image-btn');

      if (input && customBtn && isMobile()) {
        // 页面加载，如果是手机端，强行扶正按钮
        customBtn.style.transform = 'translateX(-50%) scale(1)';

        const hideBtn = () => {
          if (!isMobile()) return; // 如果中途变成了电脑端，不执行隐藏
          customBtn.style.opacity = '0';
          customBtn.style.visibility = 'hidden';
          customBtn.style.pointerEvents = 'none';
          customBtn.style.transform = 'translateX(-50%) scale(0.9)';
        };

        const showBtn = () => {
          if (!isMobile()) {
            // 如果是电脑端，彻底清空内联样式，恢复 CSS 默认
            customBtn.style.opacity = '';
            customBtn.style.visibility = '';
            customBtn.style.pointerEvents = '';
            customBtn.style.transform = '';
            return;
          }
          
          setTimeout(() => {
            if (document.activeElement !== input) {
              customBtn.style.opacity = '1';
              customBtn.style.visibility = 'visible';
              customBtn.style.pointerEvents = 'auto';
              customBtn.style.transform = 'translateX(-50%) scale(1)';
            }
          }, 100);
        };

        // 为了支持窗口拉伸，也监听 resize 事件
        const handleResize = () => {
          if (!isMobile()) {
            showBtn(); // 如果是电脑端，立刻重置
          } else {
            customBtn.style.transform = 'translateX(-50%) scale(1)';
          }
        };

        input.addEventListener('focus', hideBtn);
        input.addEventListener('blur', showBtn);
        window.addEventListener('resize', handleResize);

        // 组件卸载时清理所有事件
        return () => {
          input.removeEventListener('focus', hideBtn);
          input.removeEventListener('blur', showBtn);
          window.removeEventListener('resize', handleResize);
        };
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={wrapperRef}>
      <SearchBar {...props} />
    </div>
  );
}