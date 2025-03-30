// src/pages/HomePage.jsx
// Home page component displaying the music list on the left,
// the favorite list on the right, and a music player at the bottom.
// 主页组件：左侧显示音乐列表，右侧显示收藏列表，下方显示音乐播放器

import React from 'react';
import MusicList from '../components/MusicList';
import FavoriteList from '../components/FavoriteList';
import MusicPlayer from '../components/MusicPlayer';
import styles from '../styles/App.module.css';

const HomePage = () => {
  return (
    <div className={styles.homeContainer}>
      <h1>MelodyHub</h1>
      <div className={styles.listsContainer}>
        <div className={styles.leftPanel}>
          <MusicList />
        </div>
        <div className={styles.rightPanel}>
          <FavoriteList />
        </div>
      </div>
      <div className={styles.playerContainer}>
        <MusicPlayer />
      </div>
    </div>
  );
};

export default HomePage;
