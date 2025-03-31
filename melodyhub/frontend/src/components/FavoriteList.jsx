// src/components/FavoriteList.jsx
// Component for displaying the user's favorite (liked) songs
// 显示用户收藏列表的组件

import React, { useContext } from 'react';
import { MusicContext } from '../contexts/MusicContext';


const FavoriteList = () => {
  const { favorites, selectMusic, removeFavorite } = useContext(MusicContext);

  return (
    <div>
      <h2>Favorite List</h2>
      {favorites.length === 0 ? (
        <p>No favorites added.</p>
      ) : (
        <ul>
          {favorites.map((song) => (
            <li key={song.id} onClick={() => selectMusic(song)}>
              {song.title} - {song.artist}
           <button onClick={() => removeFavorite(song.id)}>Remove</button>

            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FavoriteList;
