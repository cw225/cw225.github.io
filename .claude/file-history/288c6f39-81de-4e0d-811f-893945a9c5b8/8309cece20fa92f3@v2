#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Agent系统测试脚本
"""

import logging
import sys
import os

# 添加当前目录到Python路径
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def setup_logging():
    """设置日志"""
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler('logs/test_agent.log', encoding='utf-8'),
            logging.StreamHandler(sys.stdout)
        ]
    )

def create_test_data():
    """创建测试数据 - 包含重复需求"""
    data = []

    # 效率工具类需求（重复5次）
    efficiency_requests = [
        "我需要一个能自动整理文件的工具，太麻烦了",
        "有没有能批量处理Excel数据的软件？工作效率太低了",
        "急需一个能自动生成PPT的工具，每次做PPT都要花很久",
        "希望能有自动化处理文档的软件，每天都要重复操作",
        "需要一个智能化的文件管理系统，自动分类整理"
    ]

    for i, req in enumerate(efficiency_requests):
        data.append({
            'platform': 'weibo' if i % 2 == 0 else 'zhihu',
            'content': req,
            'author': f'用户{i+1}',
            'publish_date': '2024-01-10 10:00:00'
        })

    # 工具软件类需求（重复3次）
    tool_requests = [
        "希望有一个AI助手能帮我写文案，太费时间了",
        "需要一个能自动生成代码的工具，提高开发效率",
        "希望能有智能化的设计助手，帮我快速出图"
    ]

    for i, req in enumerate(tool_requests):
        data.append({
            'platform': 'xiaohongshu' if i % 2 == 0 else 'douyin',
            'content': req,
            'author': f'用户{i+6}',
            'publish_date': '2024-01-10 11:00:00'
        })

    return data

def test_agents():
    """测试所有Agent"""
    setup_logging()
    logger = logging.getLogger(__name__)

    try:
        logger.info("=== 开始测试Agent系统 ===")

        # 导入Agent
        from agents.agent_manager import AgentManager

        # 创建Agent管理器
        agent_manager = AgentManager()

        # 测试数据
        test_data = create_test_data()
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
            logger.info(f"- 处理时间: {stats['processing_time']}")

            # 输出优先级需求
            logger.info("\nTOP 5 高优先级需求:")
            for i, demand in enumerate(data['priority_data']['top_10'][:5], 1):
                logger.info(f"{i}. {demand['category']} (优先级: {demand['priority_score']:.2f})")

            # 输出建议
            logger.info("\n开发建议:")
            for suggestion in data['report_data']['suggestions']:
                logger.info(f"- {suggestion}")

            # 生成报告文件
            logger.info("\n生成报告文件...")
            report_data = data['report_data']
            logger.info(f"Report data keys: {list(report_data.keys())}")
            logger.info(f"Priority data keys: {list(data['priority_data'].keys())}")
            logger.info(f"Report stats: {report_data.get('report_stats', {})}")

            # 保存HTML报告
            with open('test_agent_report.html', 'w', encoding='utf-8') as f:
                f.write(report_data['html_report'])
            logger.info("HTML报告已保存: test_agent_report.html")

            # 保存文本报告
            with open('test_agent_report.txt', 'w', encoding='utf-8') as f:
                f.write(report_data['text_report'])
            logger.info("文本报告已保存: test_agent_report.txt")

        else:
            logger.error(f"❌ Agent处理失败: {result['message']}")

        logger.info("=== Agent系统测试完成 ===")

    except Exception as e:
        logger.error(f"测试失败: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    test_agents()