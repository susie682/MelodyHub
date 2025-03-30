# controllers/favorites_controller.py
# Controller for managing the favorites list (user's liked songs)
# 管理用户收藏列表的控制器（此示例中使用内存存储）

# Global list to store favorite song IDs
# 全局变量存储收藏的音乐 id（简单示例，不适用于生产环境）
favorites = []

def get_favorites():
    """
    Return the current favorites list.
    返回当前收藏列表（音乐 id 列表）。
    """
    return favorites

def add_to_favorites(song_id):
    """
    Add a song to the favorites list if not already present.
    如果指定音乐 id 不在收藏列表中，则添加之。
    """
    if song_id not in favorites:
        favorites.append(song_id)
    return favorites

def remove_from_favorites(song_id):
    """
    Remove a song from the favorites list if present.
    如果指定音乐 id 在收藏列表中，则移除之。
    """
    if song_id in favorites:
        favorites.remove(song_id)
    return favorites
