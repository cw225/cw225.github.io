#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
测试浏览器驱动是否正常工作
"""

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.edge.options import Options
import time

def test_edge_driver():
    """测试Edge驱动"""
    try:
        # 设置Edge选项
        options = Options()
        options.add_argument('--headless')  # 无头模式
        options.add_argument('--disable-gpu')
        options.add_argument('--no-sandbox')

        # 尝试创建Edge实例
        print("正在测试Edge驱动...")
        driver = webdriver.Edge(options=options)

        # 访问测试页面
        driver.get("https://www.baidu.com")

        # 获取页面标题
        title = driver.title
        print("Edge驱动工作正常！")
        print(f"测试页面标题: {title}")

        # 截图保存
        driver.save_screenshot("test_edge.png")
        print("截图已保存为 test_edge.png")

        driver.quit()
        return True

    except Exception as e:
        print(f"Edge驱动失败: {e}")
        return False

if __name__ == '__main__':
    success = test_edge_driver()
    if success:
        print("\n测试成功！Edge驱动已经可以使用了。")
    else:
        print("\n请确保已将msedgedriver.exe放在项目目录下。")