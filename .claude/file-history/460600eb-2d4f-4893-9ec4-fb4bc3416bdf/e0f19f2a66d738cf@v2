#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
优先级排序Agent
"""

from typing import List, Dict, Any
from .base_agent import BaseAgent, ProcessingResult

class PriorityAgent(BaseAgent):
    """优先级排序Agent"""

    def __init__(self):
        super().__init__("PriorityRanking")
        self.criteria_weights = {
            'frequency': 0.3,          # 出现频率
            'commercial_potential': 0.3,  # 商业潜力
            'urgency': 0.2,           # 紧急性
            'feasibility': 0.2        # 实现难度
        }

    def process(self, input_data: Dict) -> ProcessingResult:
        """
        给需求排优先级
        input_data: {'demand_stats': [...], 'analysis_report': str}
        """
        try:
            demand_stats = input_data['demand_stats']

            # 计算每个需求的优先级分数
            prioritized_demands = []

            for demand in demand_stats:
                priority_score = self._calculate_priority_score(demand)

                prioritized_demands.append({
                    'category': demand['category'],
                    'frequency': demand['count'],
                    'commercial_potential': demand['commercial_potential'],
                    'priority_score': priority_score,
                    'urgency': self._calculate_urgency(demand),
                    'feasibility': self._calculate_feasibility(demand),
                    'implementation_difficulty': self._estimate_difficulty(demand),
                    'recommended_action': self._recommend_action(demand, priority_score),
                    'roi_estimate': self._estimate_roi(demand),
                    'timeline': self._estimate_timeline(demand),
                    'target_audience': self._identify_audience(demand)
                })

            # 按优先级分数排序
            prioritized_demands.sort(key=lambda x: x['priority_score'], reverse=True)

            # 生成建议
            suggestions = self._generate_suggestions(prioritized_demands)

            self.log(f"优先级排序完成，共 {len(prioritized_demands)} 个需求")

            return ProcessingResult(
                success=True,
                data={
                    'prioritized_demands': prioritized_demands,
                    'top_10': prioritized_demands[:10],
                    'suggestions': suggestions,
                    'summary': self._generate_summary(prioritized_demands)
                },
                message=f"成功排序 {len(prioritized_demands)} 个需求",
                confidence=0.95
            )

        except Exception as e:
            self.log(f"优先级排序失败: {e}", "error")
            return ProcessingResult(
                success=False,
                data={},
                message=f"优先级排序失败: {str(e)}"
            )

    def _calculate_priority_score(self, demand: Dict) -> float:
        """计算优先级分数"""
        score = 0.0

        # 频率得分
        frequency_score = min(demand['count'] / 100, 1.0)  # 最大100次得满分
        score += frequency_score * self.criteria_weights['frequency']

        # 商业潜力得分
        score += demand['commercial_potential'] * self.criteria_weights['commercial_potential']

        # 紧急性得分
        urgency_score = self._calculate_urgency(demand)
        score += urgency_score * self.criteria_weights['urgency']

        # 可行性得分（越高难度越低）
        feasibility_score = self._calculate_feasibility(demand)
        score += feasibility_score * self.criteria_weights['feasibility']

        return min(score, 1.0)

    def _calculate_urgency(self, demand: Dict) -> float:
        """计算紧急性"""
        urgency_keywords = ['急需', '紧急', '马上', '立刻', '迫切']

        # 基于类别
        high_urgency_categories = ['效率工具', '赚钱方法']
        if demand['category'] in high_urgency_categories:
            return 0.9

        # 基于频率（高频需求通常更紧急）
        if demand['count'] > 50:
            return 0.8
        elif demand['count'] > 30:
            return 0.6
        elif demand['count'] > 20:
            return 0.4
        else:
            return 0.2

    def _calculate_feasibility(self, demand: Dict) -> float:
        """计算可行性（越高越好）"""
        # 基于类别
        feasibility_scores = {
            '效率工具': 0.8,
            '工具软件': 0.8,
            '办公辅助': 0.7,
            '学习培训': 0.7,
            '创作设计': 0.6,
            '生活服务': 0.5,
            '娱乐休闲': 0.4,
            '赚钱方法': 0.3
        }

        category_score = feasibility_scores.get(demand['category'], 0.5)

        # 基于痛点数量（痛点越多，解决方案越复杂）
        pain_point_count = len(demand.get('top_pain_points', []))
        complexity_penalty = min(pain_point_count * 0.1, 0.3)

        return max(0.1, category_score - complexity_penalty)

    def _estimate_difficulty(self, demand: Dict) -> str:
        """估算实现难度"""
        feasibility = self._calculate_feasibility(demand)

        if feasibility >= 0.7:
            return "低"
        elif feasibility >= 0.5:
            return "中"
        else:
            return "高"

    def _recommend_action(self, demand: Dict, priority_score: float) -> str:
        """推荐行动"""
        if priority_score >= 0.8:
            return "立即开发"
        elif priority_score >= 0.6:
            return "优先开发"
        elif priority_score >= 0.4:
            return "准备开发"
        else:
            return "暂缓开发"

    def _estimate_roi(self, demand: Dict) -> str:
        """估算投资回报率"""
        potential = demand['commercial_potential']
        frequency = demand['count']

        if potential >= 0.7 and frequency >= 50:
            return "高"
        elif potential >= 0.5 and frequency >= 30:
            return "中"
        else:
            return "低"

    def _estimate_timeline(self, demand: Dict) -> str:
        """估算开发时间"""
        difficulty = self._estimate_difficulty(demand)

        time_estimates = {
            "低": "1-2周",
            "中": "2-4周",
            "高": "1-2月"
        }

        return time_estimates.get(difficulty, "未知")

    def _identify_audience(self, demand: Dict) -> str:
        """识别目标用户"""
        category = demand['category']

        audience_map = {
            '效率工具': '职场人士、学生、自由职业者',
            '工具软件': '所有互联网用户',
            '赚钱方法': '创业者、副业者、投资者',
            '办公辅助': '企业员工、管理者',
            '学习培训': '学生、职场人士',
            '创作设计': '设计师、创作者',
            '生活服务': '普通消费者',
            '娱乐休闲': '娱乐爱好者'
        }

        return audience_map.get(category, '广泛用户')

    def _generate_suggestions(self, demands: List[Dict]) -> List[str]:
        """生成建议"""
        suggestions = []

        # 优先开发建议
        top_demands = [d for d in demands if d['priority_score'] >= 0.6]
        if top_demands:
            categories = [d['category'] for d in top_demands[:3]]
            suggestions.append(f"建议优先开发 {categories} 类需求")

        # 避免建议
        low_priority = [d for d in demands if d['priority_score'] < 0.3]
        if low_priority:
            categories = [d['category'] for d in low_priority[:2]]
            suggestions.append(f"建议暂缓开发 {categories} 类需求，ROI较低")

        # 组合建议
        urgent_feasible = [d for d in demands if d['urgency'] >= 0.7 and d['feasibility'] >= 0.6]
        if urgent_feasible:
            suggestions.append("存在紧急且可行的需求，建议快速响应")

        return suggestions

    def _generate_summary(self, demands: List[Dict]) -> str:
        """生成总结"""
        total_count = len(demands)
        high_priority = len([d for d in demands if d['priority_score'] >= 0.7])
        medium_priority = len([d for d in demands if 0.4 <= d['priority_score'] < 0.7])
        low_priority = len([d for d in demands if d['priority_score'] < 0.4])

        summary = f"""
总结报告：
- 总需求数：{total_count}
- 高优先级：{high_priority}
- 中优先级：{medium_priority}
- 低优先级：{low_priority}
- 建议立即开发：{high_priority}个
- 建议准备开发：{medium_priority}个
"""
        return summary