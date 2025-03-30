# controllers/music_controller.py
# Controller for handling music-related logic
# 处理音乐列表数据的控制器

def get_all_music():
    """
    Return a list of available songs.
    返回可用音乐列表，每首音乐包含 id、title、artist 及文件 URL.
    """
    # list for demonstration

    music_list = [
        {"id": "1", "title": "Baby", "artist": "Justin Bieber&Ludacris", "file": "/static/music/Baby.mp3"},
        {"id": "2", "title": "布拉格广场", "artist": "Jolin Tsai", "file": "/static/music/布拉格广场.mp3"},
        {"id": "3", "title": "Apologize", "artist": "Timbaland", "file": "/static/music/Apologize.mp3"},
        {"id": "4", "title": "风吹麦浪", "artist": "Jian Lee", "file": "/static/music/风吹麦浪.mp3"}

    ]
    return music_list
