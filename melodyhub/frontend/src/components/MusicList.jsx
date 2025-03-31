// src/components/MusicList.jsx
// Component for displaying the list of available music
// 显示所有音乐列表的组件

import React, { useContext } from 'react';
import { MusicContext } from '../contexts/MusicContext';

// MusicList 组件接收全局状态中的音乐列表，并展示列表项
const MusicList = () => {
  const { musicList, selectMusic, addFavorite } = useContext(MusicContext);

  return (
    <div>
      <h2>Music List</h2>
      <ul>
        {musicList.map((song) => (
          <li key={song.id} onClick={() => selectMusic(song)}>
            {song.title} - {song.artist}
          <button onClick={() => addFavorite(song)}>Add to Favorites</button>

          </li>
        ))}
      </ul>
    </div>
  );
};

export default MusicList;
