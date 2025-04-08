// src/contexts/MusicContext.js
// MusicContext provides global state for the music list, favorites, and current playing music.
// MusicContext 用于全局管理音乐列表、收藏列表以及当前播放的音乐。

import React, { createContext, useState, useEffect } from 'react';

// 创建 MusicContext
export const MusicContext = createContext();

// 将文件名转换为完整 URL
const transformFileUrl = (file) => {
  // 如果 file 已经是完整的 URL，就直接返回
  if (file.startsWith('http')) return file;
  // 如果 file 已经以 /static/music 开头，则直接在前面加上服务器地址
  if (file.startsWith('/static/music')) return `http://127.0.0.1:5000${file}`;

  return `http://127.0.0.1:5000/static/music/${file}`;
};


// MusicProvider 组件：将全局状态提供给子组件使用
export const MusicProvider = ({ children }) => {
  // 存储从后端 API 获取的音乐列表数据
  const [musicList, setMusicList] = useState([]);
  // loading 状态，用于指示是否正在加载数据
  const [loading, setLoading] = useState(true);
  // error 状态，用于捕获加载过程中的错误
  const [error, setError] = useState(null);

  // useEffect 在组件挂载时自动执行，从后端 API 获取音乐列表
  useEffect(() => {
    const fetchMusic = async () => {
      try {
        // 请求后端接口为实际后端地址
        const response = await fetch('http://127.0.0.1:5000/api/music');
        // 如果响应状态不为 200-299，则抛出错误
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        // 解析 JSON 数据
        const data = await response.json();

        // 假设后端返回的数据中 file 字段只是文件名，则拼接完整 URL，指向后端的 static/music 目录
        const updatedData = data.map(item => ({
          ...item,
          file: transformFileUrl(item.file)
        }));

        // 将获取到的数据设置到 musicList 状态中
        setMusicList(updatedData);
      } catch (err) {
        // 捕获并设置错误状态
        setError(err);
      } finally {
        // 加载完成，关闭 loading 状态
        setLoading(false);
      }
    };

    fetchMusic();
  }, []); // 空依赖数组表示仅在组件挂载时执行一次

  // 其他全局状态：收藏列表和当前播放音乐
  const [favorites, setFavorites] = useState(() => {
    // 从 localStorage 中获取收藏列表，如果没有则返回空数组
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  }
  );
  const [currentMusic, setCurrentMusic] = useState(null);

  // 选择要播放的音乐
  const selectMusic = (song) => {
    setCurrentMusic(song);
  };

  // 添加歌曲到收藏列表，避免重复添加
  const addFavorite = (song) => {
    if (!favorites.find(item => item.id === song.id)) {
      //确保添加到收藏的歌曲 file字段也转换为完整 URL
      const updateSong = {
        ...song,
        file: transformFileUrl(song.file)
      };

      setFavorites([...favorites, updateSong]);
    }
  };

  // 从收藏列表中移除歌曲
  const removeFavorite = (songId) => {
    setFavorites(favorites.filter(item => item.id !== songId));
  };

  // 每次 favorites 更新时，将其保存到 localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }
  , [favorites]);
  
  return (
    <MusicContext.Provider value={{
      musicList,   // 后端获取的音乐列表数据
      loading,     // 数据加载状态
      error,       // 加载过程中发生的错误
      favorites,   // 用户的收藏列表
      currentMusic,// 当前播放的音乐
      selectMusic, // 选择音乐播放的函数
      addFavorite, // 添加收藏的函数
      removeFavorite // 移除收藏的函数
    }}>
      {children}
    </MusicContext.Provider>
  );
};
