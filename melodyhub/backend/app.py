# app.py
# Main entry point for the Flask application
# Flask 应用入口文件，初始化应用、加载中间件及路由

from flask import Flask
from flask_cors import CORS   # Import CORS for handling Cross-Origin Resource Sharing
from routes.music import music_bp
from routes.favorites import favorites_bp
from middleware.error_handler import register_error_handlers

app = Flask(__name__) # Initialize Flask application
CORS(app)  # Enable Cross-Origin Resource Sharing for all domains

# Register Blueprints: mount API endpoints under /api
app.register_blueprint(music_bp, url_prefix='/api/music')
app.register_blueprint(favorites_bp, url_prefix='/api/favorites')

# Register global error handlers
register_error_handlers(app)

if __name__ == '__main__':
    app.run(debug=True)  # 开发模式下启动 Flask 应用
