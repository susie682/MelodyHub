# routes/favorites.py
# Define routes for favorites (user liked songs) API endpoints
# 定义收藏相关的 API 路由

from flask import Blueprint, request, jsonify, make_response
from controllers.favorites_controller import get_favorites, add_to_favorites, remove_from_favorites

favorites_bp = Blueprint('favorites', __name__)

@favorites_bp.route('/', methods=['GET'])
def get_favorites_route():
    """
    GET /api/favorites/
    Returns the current favorites list (list of song IDs).
    获取当前收藏列表（音乐 id 列表）的接口
    """
    favorites = get_favorites()
    return jsonify(favorites)

@favorites_bp.route('/', methods=['POST'])
def add_favorite():
    """
    POST /api/favorites/
    Add a song to the favorites list.
    Expects a JSON body with {"song_id": "some_id"}.
    添加音乐到收藏列表，要求请求体为 JSON 格式，例：{"song_id": "1"}
    """
    data = request.get_json()
    if not data or "song_id" not in data:
        return jsonify({"error": "Missing 'song_id' in request body"}), 400
    
    song_id = data["song_id"]
    favorites = add_to_favorites(song_id)
    response = make_response(jsonify({"favorites": favorites}), 201)
    # Optionally, you can set a Location header if needed.
    return response

@favorites_bp.route('/<song_id>', methods=['DELETE'])
def delete_favorite(song_id):
    """
    DELETE /api/favorites/<song_id>
    Remove a song from the favorites list.
    删除指定的音乐（通过 song_id）从收藏列表中
    """
    favorites = remove_from_favorites(song_id)
    return jsonify({"favorites": favorites})
