// src/index.js
// Entry point of the React application
// React 应用入口，将根组件渲染到 DOM 中

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/App.module.css'; // 引入全局样式（根据需要引入）

// 创建 root 节点，并将 App 组件挂载到 id="root" 的 div 中
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
