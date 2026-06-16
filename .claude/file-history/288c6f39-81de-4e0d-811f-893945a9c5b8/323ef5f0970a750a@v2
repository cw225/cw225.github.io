#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
简单Agent测试脚本
"""

import sys
import os
import logging

# 添加当前目录到Python路径
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def setup_logging():
    """设置日志"""
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(levelname)s - %(message)s',
        handlers=[
            logging.StreamHandler(sys.stdout)
        ]
    )

def test_simple():
    """简单测试"""
    setup_logging()
    logger = logging.getLogger(__name__)

    try:
        logger.info("=== 开始简单测试 ===")

        # 导入Agent
        from agents.agent_manager import AgentManager

        # 创建Agent管理器
        agent_manager = AgentManager()

        # 测试数据
        test_data = [
            {
                'platform': 'weibo',
                'content': '我需要一个能自动整理文件的工具，太麻烦了',
                'author': '用户1',
                'publish_date': '2024-01-10 10:00:00'
            },
            {
                'platform': 'zhihu',
                'content': '希望有一个AI助手能帮我写文案，太费时间了',
                'author': '用户2',
                'publish_date': '2024-01-10 11:00:00'
            },
            {
                'platform': 'xiaohongshu',
                'content': '急需一个能自动生成PPT的工具',
                'author': '用户3',
                'publish_date': '2024-01-10 12:00:00'
            }
        ]

        logger.info(f"测试数据: {len(test_data)} 条")

        # 测试Agent处理管道
        logger.info("开始测试Agent处理管道...")
        result = agent_manager.process_pipeline(test_data)

        if result['success']:
            logger.info("✅ Agent处理成功!")

            # 输出处理结果
            data = result['data']
            stats = data['stats']

            logger.info("处理统计:")
            logger.info(f"- 原始数据: {stats['total_input']}")
            logger.info(f"- 清洗后数据: {stats['cleaned_count']}")
            logger.info(f"- 高价值需求: {stats['high_value_demands']}")
            logger.info(f"- TOP优先级: {stats['top_priorities']}")

            # 输出优先级需求
            logger.info("\nTOP 3 高优先级需求:")
            for i, demand in enumerate(data['priority_data']['top_10'][:3], 1):
                logger.info(f"{i}. {demand['category']} (优先级: {demand['priority_score']:.2f})")

            # 输出建议
            logger.info("\n开发建议:")
            for suggestion in data['priority_data']['suggestions']:
                logger.info(f"- {suggestion}")

            # 输出总结
            logger.info("\n总结:")
            logger.info(data['priority_data']['summary'])

            # 生成报告文件
            logger.info("\n生成报告文件...")
            report_data = data['report_data']

            # 保存HTML报告
            with open('simple_test_report.html', 'w', encoding='utf-8') as f:
                f.write(report_data['html_report'])
            logger.info("HTML报告已保存: simple_test_report.html")

            # 保存文本报告
            with open('simple_test_report.txt', 'w', encoding='utf-8') as f:
                f.write(report_data['text_report'])
            logger.info("文本报告已保存: simple_test_report.txt")

        else:
            logger.error(f"❌ Agent处理失败: {result['message']}")

        logger.info("=== 简单测试完成 ===")

    except Exception as e:
        logger.error(f"测试失败: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    test_simple()