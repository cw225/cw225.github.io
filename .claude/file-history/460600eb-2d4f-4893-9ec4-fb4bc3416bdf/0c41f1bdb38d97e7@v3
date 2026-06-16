#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
AI需求收集工具 - 运行脚本
使用方法:
    python run.py              # 正常运行，启动定时任务
    python run.py --test       # 测试模式
    python run.py --task full  # 立即执行完整任务
"""

import os
import sys
import subprocess
import argparse

def check_requirements():
    """检查依赖是否安装"""
    try:
        import requests
        import bs4  # beautifulsoup4的导入名
        import selenium
        import pandas
        import jieba
        import schedule
        import fake_useragent
        print("所有依赖已安装")
        return True
    except ImportError as e:
        print(f"缺少依赖: {e}")
        print("请运行: pip install -r requirements.txt")
        return False

def setup_environment():
    """设置环境"""
    # 确保数据目录存在
    os.makedirs("data", exist_ok=True)
    os.makedirs("logs", exist_ok=True)
    os.makedirs("downloads", exist_ok=True)

    print("环境设置完成")

def install_dependencies():
    """安装依赖"""
    print("正在安装依赖...")
    subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
    print("依赖安装完成")

def main():
    # 检查命令行参数
    test_mode = '--test' in sys.argv or '--mode' in sys.argv and 'test' in sys.argv
    task_arg = None
    for i, arg in enumerate(sys.argv):
        if arg == '--task' and i + 1 < len(sys.argv):
            task_arg = sys.argv[i + 1]
            break

    print("=== AI需求收集工具 ===")
    print()

    # 检查依赖
    if not check_requirements():
        choice = input("是否自动安装依赖? (y/n): ")
        if choice.lower() == 'y':
            install_dependencies()
        else:
            print("请手动安装依赖: pip install -r requirements.txt")
            return

    # 设置环境
    setup_environment()

    # 如果是测试模式，运行测试
    if test_mode:
        print("=== 运行测试模式 ===")
        test_run()  # 调用下面的测试函数
        return

    # 运行指定任务
    if task_arg:
        if task_arg == 'full':
            from main import full_job
            full_job()
        elif task_arg == 'collect':
            from main import collect_data_job
            collect_data_job()
        elif task_arg == 'analyze':
            from main import analyze_demand_job
            analyze_demand_job()
        elif task_arg == 'email':
            from main import send_email_job
            send_email_job()
    else:
        # 运行主程序（定时任务）
        from main import main as run_main
        run_main()

def test_run():
    """运行测试"""
    print("=== AI需求收集工具测试 ===")

    # 测试数据库连接
    try:
        from database import Database
        from config import Config
        config = Config()
        db = Database(config.DB_PATH)
        stats = db.get_daily_stats()
        print(f"数据库测试成功: {stats}")
    except Exception as e:
        print(f"数据库测试失败: {e}")

    # 测试邮件配置
    try:
        from email_sender import EmailSender
        from config import Config
        config = Config()
        email_sender = EmailSender(config.EMAIL_CONFIG)
        print("邮件配置测试成功")
    except Exception as e:
        print(f"邮件配置测试失败: {e}")

    # 测试浏览器驱动
    try:
        from test_driver import test_edge_driver
        test_edge_driver()
        print("浏览器驱动测试成功")
    except Exception as e:
        print(f"浏览器驱动测试失败: {e}")

if __name__ == '__main__':
    main()