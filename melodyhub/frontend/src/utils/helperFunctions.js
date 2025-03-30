// src/utils/helperFunctions.js
// Utility functions for the application
// 应用程序的辅助函数

/**
 * Format seconds into MM:SS format
 * 将秒数格式化为 MM:SS 格式
 * @param {number} seconds 
 * @returns {string}
 */
export const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  