#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import os
import sys
import logging
import schedule
import time
from datetime import datetime
import argparse

# 导入自定义模块
from config import Config
from database import Database
from data_collector import DataCollector
from demand_analyzer import DemandAnalyzer
from agents.agent_manager import AgentManager
from email_sender import EmailSender


def setup_logging(config):
    """设置日志"""
    log_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'logs')
    os.makedirs(log_dir, exist_ok=True)
    log_file = os.path.join(log_dir, 'app.log')

    logging.basicConfig(
        level=getattr(logging, config.LOG_CONFIG.get('level', 'INFO'), logging.INFO),
        format='%(asctime)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler(log_file, encoding='utf-8'),
            logging.StreamHandler(sys.stdout)
        ]
    )


def collect_data_job():
    """数据采集任务"""
    try:
        logging.info("=" * 50)
        logging.info("[任务1] 开始执行数据采集")
        logging.info("=" * 50)

        config = Config()
        db = Database(config.DB_PATH)
        collector = DataCollector(db)

        collector.collect_all(config.COLLECTION_CONFIG)

        stats = db.get_daily_stats()
        logging.info(f"[任务1] 完成，今日累计采集: {stats['collected_today']} 条")
        return stats
    except Exception as e:
        logging.error(f"[任务1] 数据采集任务失败: {e}", exc_info=True)
        return None


def analyze_demand_job():
    """需求分析任务（双通道：语义匹配 + TF-IDF聚类）"""
    try:
        logging.info("=" * 50)
        logging.info("[任务2] 开始执行需求分析")
        logging.info("=" * 50)

        config = Config()
        db = Database(config.DB_PATH)

        analyzer = DemandAnalyzer(db)
        demands = analyzer.analyze_demands()

        logging.info(f"[任务2] 完成，共识别 {len(demands)} 个需求")
        return demands
    except Exception as e:
        logging.error(f"[任务2] 需求分析任务失败: {e}", exc_info=True)
        return []


def send_email_job():
    """发送邮件任务 - 【重要改进】：无论是否有高重复需求，都发送报告"""
    try:
        logging.info("=" * 50)
        logging.info("[任务3] 开始发送邮件报告")
        logging.info("=" * 50)

        config = Config()
        db = Database(config.DB_PATH)
        email_sender = EmailSender(config.EMAIL_CONFIG)

        stats = db.get_daily_stats()

        # 【关键改进】：降低门槛，只要出现次数 >= 2 就可以展示
        min_occurrence = config.DEMAND_CONFIG.get('min_occurrence', 2)
        demands = db.get_repeated_demands(min_count=min_occurrence)

        logging.info(f"[任务3] 数据库中共有 {len(demands)} 个需求 (>= {min_occurrence} 次)")

        # 【关键改进】：总是发送邮件，即使 demands 为空也发送数据摘要
        success = email_sender.send_daily_report(demands, stats)

        if success:
            logging.info(f"[任务3] 邮件发送成功 (包含 {len(demands)} 个需求)")
        else:
            logging.error("[任务3] 邮件发送失败")

        return success
    except Exception as e:
        logging.error(f"[任务3] 邮件发送任务失败: {e}", exc_info=True)
        return False


def send_email_job_with_agent_report(report_data):
    """发送Agent生成的智能报告邮件"""
    try:
        logging.info("[任务3-Agent] 发送Agent智能报告...")

        config = Config()
        db = Database(config.DB_PATH)
        email_sender = EmailSender(config.EMAIL_CONFIG)

        stats = db.get_daily_stats()

        report_info = {
            'html_report': report_data.get('html_report', ''),
            'text_report': report_data.get('text_report', ''),
            'stats': report_data.get('report_stats', {}),
            'top_demands': report_data.get('top_10', [])[:8],
            'suggestions': report_data.get('suggestions', []),
            'summary': report_data.get('summary', '')
        }

        success = email_sender.send_agent_report(report_info, stats)

        if success:
            logging.info("[任务3-Agent] Agent报告邮件发送完成")
        else:
            logging.error("[任务3-Agent] Agent报告邮件发送失败")
        return success
    except Exception as e:
        logging.error(f"[任务3-Agent] Agent报告邮件发送失败: {e}", exc_info=True)
        return False


def full_job():
    """
    完整任务流程（推荐）:
    1. 采集数据 -> 2. 使用改进的DemandAnalyzer分析 -> 3. 发送邮件报告（总是发送）
    """
    try:
        logging.info("")
        logging.info("🚀" * 25)
        logging.info(f"开始执行完整任务链 {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        logging.info("🚀" * 25)

        config = Config()
        db = Database(config.DB_PATH)

        # Step 1: 数据采集
        logging.info("\n>>> [Step 1/3] 数据采集 <<<")
        collector = DataCollector(db)
        collector.collect_all(config.COLLECTION_CONFIG)
        stats = db.get_daily_stats()
        logging.info(f"采集完成，今日累计: {stats['collected_today']} 条")

        # Step 2: 需求分析（使用改进的双通道分析器）
        logging.info("\n>>> [Step 2/3] 需求分析 <<<")
        analyzer = DemandAnalyzer(db)
        demands = analyzer.analyze_demands()
        logging.info(f"分析完成，识别需求: {len(demands)} 个")

        # Step 3: 发送邮件（【关键改进】总是发送）
        logging.info("\n>>> [Step 3/3] 发送邮件报告 <<<")
        email_sender = EmailSender(config.EMAIL_CONFIG)

        # 从数据库获取所有已记录的需求（降低阈值到 >= 2）
        min_occurrence = config.DEMAND_CONFIG.get('min_occurrence', 2)
        all_demands = db.get_repeated_demands(min_count=min_occurrence)

        current_stats = db.get_daily_stats()
        logging.info(f"准备发送邮件，包含 {len(all_demands)} 个需求 (阈值 >= {min_occurrence})")

        success = email_sender.send_daily_report(all_demands, current_stats)

        if success:
            logging.info("✅ 完整任务执行成功，邮件已发送")
        else:
            logging.warning("⚠️ 邮件发送失败，但任务流程已完成")

        logging.info("=" * 50)
        return True

    except Exception as e:
        logging.error(f"❌ 完整任务执行失败: {e}", exc_info=True)
        # 尝试发送错误通知
        try:
            config = Config()
            email_sender = EmailSender(config.EMAIL_CONFIG)
            email_sender.send_error_report({
                'time': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': str(e)
            })
        except Exception:
            pass
        return False


def full_job_with_agent():
    """完整任务（使用Agent系统，智能分析优先级）"""
    try:
        logging.info("🤖" * 25)
        logging.info(f"Agent智能分析任务 {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        logging.info("🤖" * 25)

        config = Config()
        db = Database(config.DB_PATH)

        # Step 1: 采集
        logging.info("\n[Agent-Step 1] 数据采集...")
        collector = DataCollector(db)
        collector.collect_all(config.COLLECTION_CONFIG)

        # Step 2: Agent智能处理
        logging.info("\n[Agent-Step 2] 智能分析（Agent系统）...")
        raw_data = db.get_raw_data(limit=2000)

        if not raw_data or len(raw_data) == 0:
            logging.warning("[Agent] 没有原始数据可以分析")
            # 发送一份空数据报告
            email_sender = EmailSender(config.EMAIL_CONFIG)
            stats = db.get_daily_stats()
            email_sender.send_daily_report([], stats)
            return False

        agent_manager = AgentManager()
        result = agent_manager.process_pipeline(raw_data)

        if not result.get('success'):
            logging.warning(f"[Agent] 分析失败: {result.get('message', '未知错误')}，退化为普通分析")
            # 退化：使用普通分析器
            analyzer = DemandAnalyzer(db)
            demands = analyzer.analyze_demands()
            all_demands = db.get_repeated_demands(min_count=2)
            stats = db.get_daily_stats()
            email_sender = EmailSender(config.EMAIL_CONFIG)
            email_sender.send_daily_report(all_demands, stats)
            return False

        # 保存分析结果到数据库
        priority_data = result['data'].get('priority_data', {})
        for demand in priority_data.get('prioritized_demands', []):
            try:
                db.add_demand(
                    normalized_content=demand.get('category', ''),
                    original_content=demand.get('category', ''),
                    platform='AgentProcessed',
                    score=demand.get('priority_score', 0)
                )
            except Exception:
                pass

        # Step 3: 发送Agent报告
        logging.info("\n[Agent-Step 3] 发送智能分析报告...")
        report_data = result['data'].get('report_data', {})
        send_email_job_with_agent_report(report_data)

        # 同时保存 HTML 报告
        try:
            html_report = report_data.get('html_report', '')
            if html_report:
                with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'daily_report.html'),
                          'w', encoding='utf-8') as f:
                    f.write(html_report)
                logging.info("[Agent] HTML报告已保存到 data/daily_report.html")
        except Exception as e:
            logging.warning(f"[Agent] 保存HTML报告失败: {e}")

        logging.info("\n✅ Agent智能分析任务完成")
        return True

    except Exception as e:
        logging.error(f"❌ Agent任务执行失败: {e}", exc_info=True)
        try:
            config = Config()
            email_sender = EmailSender(config.EMAIL_CONFIG)
            email_sender.send_error_report({
                'time': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
                'error': str(e)
            })
        except Exception:
            pass
        return False


def setup_scheduler(config):
    """设置定时任务"""
    collect_time = config.COLLECTION_CONFIG.get('collect_time', '23:00')
    email_time = config.COLLECTION_CONFIG.get('email_time', '00:00')
    logging.info(f"⏰ 已配置: 每天 {collect_time} 采集, {email_time} 发送邮件")

    # 每天23:00执行数据采集和分析
    schedule.every().day.at(collect_time).do(collect_and_analyze)

    # 每天00:00发送邮件报告
    schedule.every().day.at(email_time).do(send_email_job)

    # 每6小时检查一次并发送摘要
    schedule.every(6).hours.do(_periodic_check)


def collect_and_analyze():
    """采集+分析任务"""
    try:
        logging.info("=" * 50)
        logging.info("[任务] 开始采集和分析数据")
        logging.info("=" * 50)

        config = Config()
        db = Database(config.DB_PATH)
        collector = DataCollector(db)

        collector.collect_all(config.COLLECTION_CONFIG)

        analyzer = DemandAnalyzer(db)
        demands = analyzer.analyze_demands()

        stats = db.get_daily_stats()
        logging.info(f"采集完成: {stats['collected_today']} 条, 识别 {len(demands)} 个需求")
        return True
    except Exception as e:
        logging.error(f"采集+分析任务失败: {e}", exc_info=True)
        return False


def _periodic_check():
    """周期性检查 - 每6小时如果有新数据就发送摘要邮件"""
    try:
        config = Config()
        db = Database(config.DB_PATH)
        stats = db.get_daily_stats()
        if stats['collected_today'] > 10:
            logging.info("[周期检查] 发现新数据，执行分析和邮件报告")
            analyze_demand_job()
            send_email_job()
        else:
            logging.info(f"[周期检查] 今日数据较少 ({stats['collected_today']}条)，跳过")
    except Exception as e:
        logging.error(f"[周期检查] 失败: {e}")


def run_scheduler():
    """运行定时任务调度器"""
    logging.info("⏰ 定时任务调度器已启动，等待执行时间...")
    while True:
        schedule.run_pending()
        time.sleep(60)


def test_mode():
    """测试模式"""
    logging.info("🧪" * 20)
    logging.info("进入测试模式")
    logging.info("🧪" * 20)

    config = Config()
    db = Database(config.DB_PATH)

    # 测试数据库
    logging.info("\n[测试1] 数据库...")
    stats = db.get_daily_stats()
    logging.info(f"数据库状态: 今日采集 {stats['collected_today']} 条, 发现需求 {stats['demands_today']} 条")

    # 测试邮件发送
    logging.info("\n[测试2] 发送测试邮件...")
    email_sender = EmailSender(config.EMAIL_CONFIG)
    email_success = email_sender.send_test_email()
    if email_success:
        logging.info("✅ 测试邮件发送成功，请查收邮箱")
    else:
        logging.error("❌ 测试邮件发送失败，请检查邮箱配置")

    # 执行一次完整任务
    logging.info("\n[测试3] 执行完整任务...")
    full_job()

    logging.info("\n🧪 测试模式完成")


def main():
    parser = argparse.ArgumentParser(description='AI需求收集工具（改进版）')
    parser.add_argument('--mode', choices=['normal', 'test'], default='normal',
                      help='运行模式: normal-正常模式, test-测试模式')
    parser.add_argument('--task', choices=['collect', 'analyze', 'email', 'full', 'agent'],
                      help='执行指定任务: collect-采集, analyze-分析, email-发送, full-完整, agent-Agent智能')

    args = parser.parse_args()

    config = Config()
    setup_logging(config)

    logging.info("=" * 50)
    logging.info("🤖 AI需求收集工具 - 智能分析版")
    logging.info(f"启动时间: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    logging.info(f"运行模式: {args.mode}")
    logging.info("=" * 50)

    if args.mode == 'test':
        test_mode()
        return

    if args.task:
        if args.task == 'collect':
            collect_data_job()
        elif args.task == 'analyze':
            analyze_demand_job()
        elif args.task == 'email':
            send_email_job()
        elif args.task == 'full':
            full_job()
        elif args.task == 'agent':
            full_job_with_agent()
    else:
        # 默认：启动定时任务调度
        setup_scheduler(config)
        run_scheduler()


if __name__ == '__main__':
    main()
