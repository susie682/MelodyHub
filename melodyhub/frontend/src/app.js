// src/App.js
// Root component of the application
// 应用根组件，包裹全局上下文提供器，并渲染主页

import React from 'react';
import HomePage from './pages/HomePage';
import { MusicProvider } from './contexts/MusicContext';

function App() {
  return (
    // MusicProvider 提供全局音乐相关状态，如音乐列表、收藏、当前播放等
    <MusicProvider>
      <HomePage />
    </MusicProvider>
  );
}

export default App;
