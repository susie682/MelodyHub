// src/components/MusicPlayer.jsx
// Component for playing the selected music with different play modes
// 音乐播放器组件，支持不同播放模式

import React, { useContext, useState, useEffect, useRef } from 'react';
import { MusicContext } from '../contexts/MusicContext';

const MusicPlayer = () => {
  const { currentMusic } = useContext(MusicContext);
  const [playMode, setPlayMode] = useState('sequential'); // 'single', 'sequential', 'random'
  const audioRef = useRef(null);

  // 当 currentMusic 改变时自动播放
  useEffect(() => {
    if (currentMusic && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play();
    }
  }, [currentMusic]);

  // 播放模式切换按钮点击事件
  const togglePlayMode = () => {
    // 循环切换播放模式：单曲 -> 顺序 -> 随机
    const modes = ['single', 'sequential', 'random'];
    const currentIndex = modes.indexOf(playMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setPlayMode(nextMode);
  };

  return (
    <div>
      <h2>Music Player</h2>
      {currentMusic ? (
        <div>
          <p>Now Playing: {currentMusic.title} - {currentMusic.artist}</p>
          {/* HTML5 audio 标签播放音乐 */}
          <audio ref={audioRef} controls>
            <source src={currentMusic.file} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
          <button onClick={togglePlayMode}>
            Switch Play Mode (Current: {playMode})
          </button>
        </div>
      ) : (
        <p>No music selected.</p>
      )}
    </div>
  );
};

export default MusicPlayer;
