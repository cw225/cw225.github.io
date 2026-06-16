#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Agent管理器 - 协调各个Agent的工作
"""

import logging
from datetime import datetime
from typing import List, Dict, Any
from .base_agent import ProcessingResult
from .data_cleaning_agent import DataCleaningAgent
from .demand_analysis_agent import DemandAnalysisAgent
from .priority_agent import PriorityAgent
from .report_agent import ReportAgent

class AgentManager:
    """Agent管理器"""

    def __init__(self):
        self.logger = logging.getLogger("AgentManager")
        self.agents = {
            'cleaning': DataCleaningAgent(),
            'analysis': DemandAnalysisAgent(),
            'priority': PriorityAgent(),
            'report': ReportAgent()
        }

    def process_pipeline(self, raw_data: List[Dict]) -> Dict:
        """
        处理管道：raw_data -> cleaned_data -> analysis -> priority -> report
        """
        start_time = datetime.now()

        try:
            # 1. 数据清洗
            self.logger.info("Step 1: 开始数据清洗...")
            cleaning_result = self.agents['cleaning'].process(raw_data)

            if not cleaning_result.success:
                raise Exception(f"数据清洗失败: {cleaning_result.message}")

            cleaned_data = cleaning_result.data
            self.logger.info(f"数据清洗完成，保留 {len(cleaned_data)} 条数据")

            # 2. 需求分析
            self.logger.info("Step 2: 开始需求分析...")
            analysis_result = self.agents['analysis'].process(cleaned_data)

            if not analysis_result.success:
                raise Exception(f"需求分析失败: {analysis_result.message}")

            analysis_data = analysis_result.data
            self.logger.info(f"需求分析完成，发现 {len(analysis_data.get('demand_stats', []))} 个高价值需求")

            # 3. 优先级排序
            self.logger.info("Step 3: 开始优先级排序...")
            priority_input = {
                'demand_stats': analysis_data['demand_stats'],
                'analysis_report': analysis_data['analysis_report']
            }
            priority_result = self.agents['priority'].process(priority_input)

            if not priority_result.success:
                raise Exception(f"优先级排序失败: {priority_result.message}")

            priority_data = priority_result.data
            self.logger.info(f"优先级排序完成，TOP 10: {len(priority_data.get('top_10', []))}")

            # 4. 生成报告
            self.logger.info("Step 4: 开始生成报告...")
            report_input = {
                'prioritized_demands': priority_data['prioritized_demands'],
                'top_10': priority_data['top_10'],
                'suggestions': priority_data['suggestions'],
                'summary': priority_data['summary'],
                'analysis_data': analysis_data
            }
            report_result = self.agents['report'].process(report_input)

            if not report_result.success:
                raise Exception(f"报告生成失败: {report_result.message}")

            report_data = report_result.data
            self.logger.info("报告生成完成")

            # 记录处理统计
            processing_time = datetime.now() - start_time
            stats = {
                'total_input': len(raw_data),
                'cleaned_count': len(cleaned_data),
                'high_value_demands': len(analysis_data.get('demand_stats', [])),
                'top_priorities': len(priority_data.get('top_10', [])),
                'processing_time': str(processing_time),
                'confidence': cleaning_result.confidence * analysis_result.confidence * priority_result.confidence * report_result.confidence
            }

            # 返回完整结果
            result = {
                'success': True,
                'data': {
                    'stats': stats,
                    'cleaned_data': cleaned_data,
                    'analysis_data': analysis_data,
                    'priority_data': priority_data,
                    'report_data': report_data
                },
                'message': f"成功处理 {len(raw_data)} 条数据",
                'processing_time': processing_time
            }

            self.logger.info(f"处理管道完成，耗时 {processing_time}")
            return result

        except Exception as e:
            error_time = datetime.now() - start_time
            self.logger.error(f"处理管道失败: {e}", exc_info=True)
            return {
                'success': False,
                'data': {},
                'message': f"处理失败: {str(e)}",
                'error': str(e),
                'processing_time': error_time
            }

    def get_agent_status(self) -> Dict[str, Dict]:
        """获取各个Agent的状态"""
        status = {}
        for name, agent in self.agents.items():
            status[name] = {
                'name': agent.name,
                'type': type(agent).__name__,
                'enabled': True,
                'last_run': None  # 可以添加运行时间跟踪
            }
        return status

    def test_agents(self) -> Dict[str, bool]:
        """测试所有Agent"""
        test_results = {}

        # 创建测试数据
        test_data = [
            {
                'platform': 'test',
                'content': '我需要一个提高工作效率的工具',
                'author': 'test_user',
                'publish_date': datetime.now()
            },
            {
                'platform': 'test',
                'content': '这个软件太难用了，希望能自动化处理',
                'author': 'test_user',
                'publish_date': datetime.now()
            }
        ]

        try:
            # 运行完整测试
            result = self.process_pipeline(test_data)
            test_results['full_pipeline'] = result['success']

            if result['success']:
                # 测试各个Agent
                cleaning_result = self.agents['cleaning'].process(test_data)
                test_results['cleaning'] = cleaning_result['success']

                analysis_result = self.agents['analysis'].process(test_data)
                test_results['analysis'] = analysis_result['success']

                priority_result = self.agents['priority'].process({'demand_stats': [], 'analysis_report': ''})
                test_results['priority'] = priority_result['success']

                report_result = self.agents['report'].process({'prioritized_demands': [], 'top_10': [], 'suggestions': [], 'summary': ''})
                test_results['report'] = report_result['success']

        except Exception as e:
            self.logger.error(f"Agent测试失败: {e}")
            test_results['error'] = str(e)

        return test_results