// src/components/MusicPlayer.jsx
// Component for playing the selected music with different play modes
// 音乐播放器组件，支持不同播放模式

import React, { useContext, useState, useEffect, useRef } from 'react';
import { MusicContext } from '../contexts/MusicContext';

const MusicPlayer = () => {
  const { currentMusic, musicList, selectMusic } = useContext(MusicContext);
  const [playMode, setPlayMode] = useState('sequential'); // 'single', 'sequential', 'random'
  const audioRef = useRef(null);

  // 当 currentMusic 改变时自动播放
  useEffect(() => {
    if (currentMusic && audioRef.current) {
      console.log("Current music object:", currentMusic);//debug
      console.log("Current music file:", currentMusic.file);//debug

      const audio = audioRef.current;

      //finished playing
      audioRef.current.pause();
      audioRef.current.currentTime = 0;

      //play again
      //audioRef.current.load();
      audioRef.current.play().catch((error) => {
        console.error("Error playing music: ", error);
      }
      );
    }
  }, [currentMusic]);

  // 监听 audio 的 ended 事件，实现自动播放下一首的逻辑
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (playMode === 'single') {
        // 单曲循环：重置播放进度后重新播放
        audio.currentTime = 0;
        audio.play().catch((err) => console.error("Error replaying music: ", err));
      } else if (playMode === 'sequential') {
        playNextSequential();
      } else if (playMode === 'random') {
        playRandom();
      }
    };

    audio.addEventListener('ended', handleEnded);

    // 清理事件监听器
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [playMode, currentMusic, musicList]);

  // 定义顺序播放下一首的函数
  const playNextSequential = () => {
    if (!musicList || musicList.length === 0 || !currentMusic) return;
    const currentIndex = musicList.findIndex(item => item.id === currentMusic.id);
    // 计算下一首索引（如果当前为最后一首则返回第一首）
    const nextIndex = (currentIndex + 1) % musicList.length;
    selectMusic(musicList[nextIndex]);
  };

  // 定义随机播放的函数
  const playRandom = () => {
    if (!musicList || musicList.length === 0) return;
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * musicList.length);
    } while (musicList[randomIndex].id === currentMusic?.id && musicList.length > 1);
    selectMusic(musicList[randomIndex]);
  };
  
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
          <audio ref={audioRef} controls src={currentMusic.file}>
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
