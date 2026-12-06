import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { motion, AnimatePresence } from 'framer-motion';
import newsData from '@site/src/data/news.json';
import tabsConfig from '@site/src/data/tabs.json';
import styles from './index.module.css';

// --- 服务器状态组件 ---
function ServerStats() {
  const [stats, setStats] = useState({
    online: false,
    players: '加载中...',
    version: '加载中...',
  });

  const SERVER_IP = 'mc.geyino.top';

  useEffect(() => {
    const fetchServerStatus = async () => {
      try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${SERVER_IP}`);
        const data = await response.json();

        if (data.online) {
          setStats(prev => ({
            ...prev,
            online: true,
            players: data.players.online,
            version: data.version || '未知版本',
          }));
        } else {
          setStats(prev => ({
            ...prev,
            online: false,
            players: 0,
            version: '加载中...',
          }));
        }
      } catch (error) {
        console.error("获取服务器状态失败:", error);
      }
    };

    fetchServerStatus();
    const interval = setInterval(fetchServerStatus, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.statsContainer}>
      <div className={styles.statItem}>
        <span className={styles.statNum}>mc.geyino.top</span>
        <span className={styles.statLabel}>SERVER IP</span>
      </div>
      <div className={styles.statItem}>
        <span className={styles.statNum}>{stats.players}</span>
        <span className={styles.statLabel}>ONLINE</span>
      </div>
      <div className={styles.statItem}>
        <span className={styles.statNum}>1.21.11</span>
        <span className={styles.statLabel}>SERVER VERSION</span>
      </div>
    </div>
  );
}

// --- 资讯卡片组件 ---
function NewsCard() {
  const [activeTab, setActiveTab] = useState(tabsConfig.tabs[0]);
  const hasContent = newsData[activeTab] && newsData[activeTab].length > 0;

  return (
    <div className={styles.newsCard}>
      <div className={styles.newsTabs}>
        {tabsConfig.tabs.map((tab) => (
          <button
            key={tab}
            className={clsx(styles.newsTab, activeTab === tab && styles.newsTabActive)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="newsTabUnderline"
                className={styles.newsTabUnderline}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className={styles.newsListWrapper}>
        <AnimatePresence mode="wait">
          {hasContent ? (
            <motion.ul
              key={activeTab}
              className={styles.newsList}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {newsData[activeTab].map((item, index) => (
                <li key={index} className={styles.newsItem}>
                  <Link to={item.link || '/docs/updates'} className={styles.newsLink}>
                    <span className={styles.newsTitle}>{item.title}</span>
                    <span className={styles.newsDate}>{item.date}</span>
                  </Link>
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              key={`empty-${activeTab}`}
              className={styles.emptyState}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              空空如也
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// --- 启动屏组件 ---
function LaunchScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000); // 2.0 秒后自动消失
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      className={styles.launchScreen}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <motion.h1
        className={styles.launchTitle}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        苍岚屿
      </motion.h1>
      <motion.p
        className={styles.launchSubtitle}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        灵境空岛生存 ， 一键启程
      </motion.p>
    </motion.div>
  );
}

// --- 主页面内容 ---
function HomepageHeader() {
  return (
    <header className={styles.heroContainer}>
      <div className={clsx('container', styles.heroLayout)}>
        <div className={styles.heroLeft}>
          <div className={styles.domainText}>mc.geyino.top</div>

          <Heading as="h1" className={styles.mainTitle}>
            苍岚屿
          </Heading>

          <p className={styles.subText}>
            原版空岛生存改良 | 和谐社区 | 长期测试
          </p>

          <div className={styles.buttonGroup}>
            <Link className={styles.btnPrimary} to="/docs/start">
              立即开始吧 &rarr;
            </Link>
            <Link className={styles.btnSecondary} to="/docs/category/常见疑问解答">
              常见问题
            </Link>
            <Link className={styles.btnSecondary} to="/docs/category/玩法百科">
              玩法教程
            </Link>
          </div>

          <NewsCard />
          <ServerStats />
        </div>

        <div className={styles.heroRight}>
          <img src="/img/logo.png" alt="苍岚屿 Logo" className={styles.heroLogo} />
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const [showLaunch, setShowLaunch] = useState(true);

  return (
    <Layout title={`${siteConfig.title}`} description="Server Home">
      <AnimatePresence>
        {showLaunch && <LaunchScreen onFinish={() => setShowLaunch(false)} />}
      </AnimatePresence>
      <HomepageHeader />
      <main></main>
    </Layout>
  );
}