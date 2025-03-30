# config/config.py
# Configuration file for the Flask app
# Flask 应用的配置文件

import os

class Config:
    DEBUG = os.getenv('FLASK_DEBUG', True)
    # MUSIC_FOLDER: The folder where music files are stored
    # MUSIC_FOLDER: 存放音乐文件的目录（音乐放在 backend/static/music 下）
    MUSIC_FOLDER = os.path.join(os.getcwd(), 'static', 'music')
