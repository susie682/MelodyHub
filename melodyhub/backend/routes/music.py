# routes/music.py
# Define routes for music-related API endpoints
# 定义音乐相关的 API 路由

from flask import Blueprint, jsonify
from controllers.music_controller import get_all_music

# 创建 Blueprint 用于音乐相关路由
music_bp = Blueprint('music', __name__)

@music_bp.route('/', methods=['GET'])
def get_music():
    """
    GET /api/music/
    Returns a list of available songs.
    返回可用音乐列表的 API 接口
    """
    music_list = get_all_music()
    return jsonify(music_list)
