# middleware/error_handler.py
# Global error handlers for the Flask application
# 全局错误处理器，处理 404 和 500 错误

from flask import jsonify

def register_error_handlers(app):
    @app.errorhandler(404)
    def not_found_error(error):
        response = jsonify({"error": "Not Found", "message": str(error)})
        response.status_code = 404
        return response

    @app.errorhandler(500)
    def internal_error(error):
        response = jsonify({"error": "Internal Server Error", "message": str(error)})
        response.status_code = 500
        return response
