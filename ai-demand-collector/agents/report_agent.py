#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
报告生成Agent
"""

from typing import List, Dict, Any
from datetime import datetime
import json
from .base_agent import BaseAgent, ProcessingResult

class ReportAgent(BaseAgent):
    """报告生成Agent"""

    def __init__(self):
        super().__init__("ReportGeneration")

    def process(self, input_data: Dict) -> ProcessingResult:
        """
        生成最终报告
        input_data: 包含优先级排序结果和分析数据
        """
        try:
            # 提取数据
            prioritized_demands = input_data.get('prioritized_demands', [])
            top_10 = input_data.get('top_10', [])
            suggestions = input_data.get('suggestions', [])
            summary = input_data.get('summary', '')

            # 生成HTML报告
            html_report = self._generate_html_report(top_10, suggestions, summary)

            # 生成文本报告
            text_report = self._generate_text_report(top_10, suggestions, summary)

            # 生成JSON数据
            json_data = self._generate_json_data(input_data)

            self.log(f"报告生成完成，包含 {len(top_10)} 个高优先级需求")

            return ProcessingResult(
                success=True,
                data={
                    'html_report': html_report,
                    'text_report': text_report,
                    'json_data': json_data,
                    'summary': summary,
                    'report_stats': {
                        'total_demands': len(prioritized_demands),
                        'top_demands': len(top_10),
                        'suggestions': len(suggestions)
                    }
                },
                message="报告生成成功",
                confidence=1.0
            )

        except Exception as e:
            self.log(f"报告生成失败: {e}", "error")
            return ProcessingResult(
                success=False,
                data={},
                message=f"报告生成失败: {str(e)}"
            )

    def _generate_html_report(self, top_10: List[Dict], suggestions: List[str], summary: str) -> str:
        """生成HTML报告"""
        current_time = datetime.now().strftime("%Y年%m月%d日 %H:%M")

        html = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI需求收集报告 - {current_time}</title>
    <style>
        body {{
            font-family: "Microsoft YaHei", Arial, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }}
        .container {{
            max-width: 1000px;
            margin: 0 auto;
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            overflow: hidden;
        }}
        .header {{
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }}
        .header h1 {{
            margin: 0;
            font-size: 32px;
        }}
        .header p {{
            margin: 10px 0 0 0;
            opacity: 0.9;
        }}
        .stats {{
            display: flex;
            justify-content: space-around;
            padding: 20px;
            background-color: #f8f9fa;
            border-bottom: 1px solid #dee2e6;
        }}
        .stat-item {{
            text-align: center;
        }}
        .stat-number {{
            font-size: 28px;
            font-weight: bold;
            color: #495057;
        }}
        .stat-label {{
            font-size: 14px;
            color: #6c757d;
            margin-top: 5px;
        }}
        .content {{
            padding: 30px;
        }}
        .section {{
            margin-bottom: 30px;
        }}
        .section-title {{
            font-size: 24px;
            color: #212529;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #e9ecef;
        }}
        .demand-item {{
            border: 1px solid #e9ecef;
            border-radius: 8px;
            margin-bottom: 15px;
            padding: 20px;
            background-color: #fff;
            transition: box-shadow 0.3s ease;
        }}
        .demand-item:hover {{
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }}
        .demand-header {{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }}
        .demand-title {{
            font-size: 18px;
            font-weight: bold;
            color: #212529;
        }}
        .priority-score {{
            background-color: #28a745;
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
        }}
        .demand-meta {{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 10px;
        }}
        .meta-item {{
            background-color: #f8f9fa;
            padding: 10px;
            border-radius: 5px;
        }}
        .meta-label {{
            font-size: 12px;
            color: #6c757d;
            margin-bottom: 5px;
        }}
        .meta-value {{
            font-weight: bold;
            color: #495057;
        }}
        .suggestions {{
            background-color: #e3f2fd;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #2196f3;
        }}
        .suggestions ul {{
            margin: 10px 0;
            padding-left: 20px;
        }}
        .suggestions li {{
            margin-bottom: 5px;
        }}
        .summary {{
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #6c757d;
        }}
        .footer {{
            text-align: center;
            padding: 20px;
            background-color: #f8f9fa;
            color: #6c757d;
            font-size: 14px;
        }}
        .urgency-high {{
            color: #dc3545;
            font-weight: bold;
        }}
        .urgency-medium {{
            color: #ffc107;
            font-weight: bold;
        }}
        .urgency-low {{
            color: #28a745;
            font-weight: bold;
        }}
        .difficulty-high {{
            color: #dc3545;
        }}
        .difficulty-medium {{
            color: #ffc107;
        }}
        .difficulty-low {{
            color: #28a745;
        }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>AI需求收集日报</h1>
            <p>生成时间：{current_time}</p>
        </div>

        <div class="stats">
            <div class="stat-item">
                <div class="stat-number">{len(top_10)}</div>
                <div class="stat-label">高优先级需求</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">{len(suggestions)}</div>
                <div class="stat-label">开发建议</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">10</div>
                <div class="stat-label">推荐开发</div>
            </div>
        </div>

        <div class="content">
            <div class="section">
                <h2 class="section-title">🔥 TOP 10 高优先级需求</h2>
        '''

        for i, demand in enumerate(top_10[:10], 1):
            urgency_class = f"urgency-{self._get_urgency_level(demand['urgency'])}"
            difficulty_class = f"difficulty-{self._get_difficulty_level(demand['feasibility'])}"

            html += f'''
                    <div class="demand-item">
                        <div class="demand-header">
                            <div class="demand-title">{i}. {demand['category']}</div>
                            <div class="priority-score">优先级: {demand['priority_score']:.2f}</div>
                        </div>
                        <div class="demand-meta">
                            <div class="meta-item">
                                <div class="meta-label">出现频次</div>
                                <div class="meta-value">{demand['frequency']}次</div>
                            </div>
                            <div class="meta-item">
                                <div class="meta-label">商业潜力</div>
                                <div class="meta-value">{demand['commercial_potential']:.2f}</div>
                            </div>
                            <div class="meta-item">
                                <div class="meta-label">紧急程度</div>
                                <div class="meta-value {urgency_class}">{self._format_urgency(demand['urgency'])}</div>
                            </div>
                            <div class="meta-item">
                                <div class="meta-label">实现难度</div>
                                <div class="meta-value {difficulty_class}">{demand['implementation_difficulty']}</div>
                            </div>
                            <div class="meta-item">
                                <div class="meta-label">建议行动</div>
                                <div class="meta-value">{demand['recommended_action']}</div>
                            </div>
                            <div class="meta-item">
                                <div class="meta-label">开发周期</div>
                                <div class="meta-value">{demand['timeline']}</div>
                            </div>
                        </div>
                        <div class="meta-item">
                            <div class="meta-label">目标用户</div>
                            <div class="meta-value">{demand['target_audience']}</div>
                        </div>
                    </div>
            '''

        html += '''
            </div>

            <div class="section">
                <h2 class="section-title">💡 开发建议</h2>
                <div class="suggestions">
        '''

        for suggestion in suggestions:
            html += f'<ul><li>{suggestion}</li></ul>'

        html += '''
                </div>
            </div>

            <div class="section">
                <h2 class="section-title">📊 总结报告</h2>
                <div class="summary">
        '''

        html += f'''
                    <p>{summary.replace(chr(10), '<br>')}</p>
        '''

        html += '''
                </div>
            </div>
        </div>

        <div class="footer">
            <p>AI需求收集工具 - 自动生成</p>
            <p>本报告由需求收集工具自动生成，每天定时发送</p>
        </div>
    </div>
</body>
</html>
        '''

        return html

    def _generate_text_report(self, top_10: List[Dict], suggestions: List[str], summary: str) -> str:
        """生成文本报告"""
        current_time = datetime.now().strftime("%Y年%m月%d日 %H:%M")

        report = f"""
=========================================
              AI需求收集日报
=========================================
生成时间：{current_time}

🔥 TOP 10 高优先级需求：
"""

        for i, demand in enumerate(top_10[:10], 1):
            report += f"""
{i}. {demand['category']}
   ├── 出现频次：{demand['frequency']}次
   ├── 商业潜力：{demand['commercial_potential']:.2f}
   ├── 紧急程度：{self._format_urgency(demand['urgency'])}
   ├── 实现难度：{demand['implementation_difficulty']}
   ├── 建议行动：{demand['recommended_action']}
   ├── 开发周期：{demand['timeline']}
   ├── 目标用户：{demand['target_audience']}
   └── ROI估算：{demand['roi_estimate']}
"""

        report += """

💡 开发建议：
"""
        for i, suggestion in enumerate(suggestions, 1):
            report += f"{i}. {suggestion}\n"

        report += f"""

📊 总结报告：
{summary}

=========================================
感谢使用AI需求收集工具
=========================================
"""

        return report

    def _generate_json_data(self, input_data: Dict) -> str:
        """生成JSON数据"""
        data = {
            'timestamp': datetime.now().isoformat(),
            'report_type': 'daily_demand_analysis',
            'data': input_data
        }
        return json.dumps(data, ensure_ascii=False, indent=2)

    def _get_urgency_level(self, urgency: float) -> str:
        """获取紧急程度级别"""
        if urgency >= 0.7:
            return 'high'
        elif urgency >= 0.4:
            return 'medium'
        else:
            return 'low'

    def _get_difficulty_level(self, feasibility: float) -> str:
        """获取难度级别"""
        if feasibility >= 0.7:
            return 'low'
        elif feasibility >= 0.5:
            return 'medium'
        else:
            return 'high'

    def _format_urgency(self, urgency: float) -> str:
        """格式化紧急程度"""
        if urgency >= 0.7:
            return '紧急'
        elif urgency >= 0.4:
            return '一般'
        else:
            return '不紧急'