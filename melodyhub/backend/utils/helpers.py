# utils/helpers.py
# Utility functions for the application
# 应用程序的通用工具函数

import uuid

def generate_uuid():
    """
    Generate a unique identifier using uuid4.
    使用 uuid4 生成唯一标识符
    """
    return str(uuid.uuid4())
