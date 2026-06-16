#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
需求分析Agent
"""

import re
import jieba
from typing import List, Dict, Any, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from collections import Counter
import json
from .base_agent import BaseAgent, ProcessingResult

class DemandAnalysisAgent(BaseAgent):
    """需求分析Agent"""

    def __init__(self):
        super().__init__("DemandAnalysis")
        self.demand_categories = self._load_demand_categories()

    def _load_demand_categories(self) -> Dict:
        """加载需求类别"""
        return {
            '效率工具': ['效率', '自动化', '节省时间', '提高效率', '批量处理', '一键', '自动', '智能'],
            '工具软件': ['工具', '软件', '应用', '程序', '插件', '脚本', '脚本', '模块'],
            '学习培训': ['学习', '教程', '课程', '培训', '教学', '指导', '入门', '进阶'],
            '赚钱方法': ['赚钱', '副业', '创业', '收入', '变现', '兼职', '投资', '理财'],
            '生活服务': ['生活', '服务', '便利', '快捷', '实用', '日常', '居家', '出行'],
            '娱乐休闲': ['娱乐', '游戏', '休闲', '放松', '娱乐', '有趣', '好玩'],
            '办公辅助': ['办公', '文档', '表格', 'PPT', '演示', '会议', '协作', '管理'],
            '创作设计': ['设计', '创作', '写作', '绘画', '制作', '编辑', '美化']
        }

    def process(self, input_data: List[Dict]) -> ProcessingResult:
        """
        分析需求
        input_data: 清洗后的数据列表
        """
        try:
            # 提取文本
            texts = [item['content'] for item in input_data]

            # 分析文本
            analysis_results = []

            # 1. 分析每个文本
            for text in texts:
                analysis = self._analyze_single_text(text)
                analysis_results.append(analysis)

            # 2. 聚类相似需求
            clusters = self._cluster_similar_demands(analysis_results)

            # 3. 统计需求频次
            demand_stats = self._calculate_demand_stats(clusters)

            # 4. 生成分析报告
            analysis_report = self._generate_analysis_report(demand_stats)

            self.log(f"需求分析完成，发现 {len(demand_stats)} 个高价值需求")

            return ProcessingResult(
                success=True,
                data={
                    'demand_clusters': clusters,
                    'demand_stats': demand_stats,
                    'analysis_report': analysis_report,
                    'total_analyzed': len(input_data)
                },
                message=f"成功分析 {len(input_data)} 条数据",
                confidence=0.9
            )

        except Exception as e:
            self.log(f"需求分析失败: {e}", "error")
            return ProcessingResult(
                success=False,
                data={},
                message=f"需求分析失败: {str(e)}"
            )

    def _analyze_single_text(self, text: str) -> Dict:
        """分析单个文本"""
        # 分词
        words = jieba.lcut(text)

        # 识别类别
        category = self._identify_category(text)

        # 提取痛点关键词
        pain_points = self._extract_pain_points(text)

        # 提取解决方案关键词
        solutions = self._extract_solutions(text)

        # 计算重要性分数
        importance_score = self._calculate_importance(text, words)

        return {
            'text': text,
            'category': category,
            'pain_points': pain_points,
            'solutions': solutions,
            'importance_score': importance_score,
            'word_count': len(words),
            'keywords': self._extract_keywords(text)
        }

    def _identify_category(self, text: str) -> str:
        """识别需求类别"""
        for category, keywords in self.demand_categories.items():
            for keyword in keywords:
                if keyword in text:
                    return category
        return '其他'

    def _extract_pain_points(self, text: str) -> List[str]:
        """提取痛点"""
        pain_point_patterns = [
            r'(\w+烦|\w+难|\w+慢|\w+差|\w+累)',
            r'(\w+问题|\w+不好|\w+不满意)',
            r'(\w+瓶颈|\w+限制)'
        ]

        pain_points = []
        for pattern in pain_point_patterns:
            matches = re.findall(pattern, text)
            pain_points.extend(matches)

        return list(set(pain_points))

    def _extract_solutions(self, text: str) -> List[str]:
        """提取解决方案"""
        solution_patterns = [
            r'需要(\w+)',
            r'希望(\w+)',
            r'想要(\w+)',
            r'(\w+)就好',
            r'如果能(\w+)'
        ]

        solutions = []
        for pattern in solution_patterns:
            matches = re.findall(pattern, text)
            solutions.extend(matches)

        return list(set(solutions))

    def _calculate_importance(self, text: str, words: List[str]) -> float:
        """计算重要性分数"""
        score = 0.0

        # 基于长度
        score += min(len(words) / 100, 0.3)

        # 基于关键词权重
        important_keywords = ['急需', '重要', '必须', '关键', '核心', '迫切', '急需']
        for keyword in important_keywords:
            if keyword in text:
                score += 0.1

        # 基于表达强度
        intensity_keywords = ['非常', '特别', '极其', '太', '超级']
        for keyword in intensity_keywords:
            if keyword in text:
                score += 0.05

        return min(score, 1.0)

    def _extract_keywords(self, text: str) -> List[str]:
        """提取关键词"""
        # 使用TF-IDF提取关键词
        try:
            vectorizer = TfidfVectorizer(max_features=10)
            tfidf_matrix = vectorizer.fit_transform([text])
            feature_names = vectorizer.get_feature_names_out()
            scores = tfidf_matrix.toarray()[0]

            # 按分数排序
            keyword_scores = list(zip(feature_names, scores))
            keyword_scores.sort(key=lambda x: x[1], reverse=True)

            return [kw for kw, score in keyword_scores if score > 0]
        except:
            return []

    def _cluster_similar_demands(self, analysis_results: List[Dict]) -> List[Dict]:
        """聚类相似需求"""
        if len(analysis_results) < 2:
            return analysis_results

        # 简单聚类：基于类别
        clusters = {}
        for result in analysis_results:
            category = result['category']
            if category not in clusters:
                clusters[category] = []
            clusters[category].append(result)

        # 转换为列表
        cluster_list = []
        for category, items in clusters.items():
            cluster_list.append({
                'category': category,
                'items': items,
                'count': len(items),
                'avg_importance': sum(item['importance_score'] for item in items) / len(items)
            })

        return cluster_list

    def _calculate_demand_stats(self, clusters: List[Dict], min_occurrence: int = 1) -> List[Dict]:
        """计算需求数据统计"""
        stats = []

        for cluster in clusters:
            if cluster['count'] >= min_occurrence:  # 只保留出现次数>=min_occurrence的
                stats.append({
                    'category': cluster['category'],
                    'count': cluster['count'],
                    'avg_importance': cluster['avg_importance'],
                    'top_pain_points': self._get_top_pain_points(cluster['items']),
                    'top_solutions': self._get_top_solutions(cluster['items']),
                    'top_keywords': self._get_top_keywords(cluster['items']),
                    'commercial_potential': self._calculate_commercial_potential(cluster)
                })

        # 按出现次数排序
        stats.sort(key=lambda x: x['count'], reverse=True)

        return stats

    def _get_top_pain_points(self, items: List[Dict]) -> List[str]:
        """获取顶级痛点"""
        all_pain_points = []
        for item in items:
            all_pain_points.extend(item['pain_points'])
        return Counter(all_pain_points).most_common(3)

    def _get_top_solutions(self, items: List[Dict]) -> List[str]:
        """获取顶级解决方案"""
        all_solutions = []
        for item in items:
            all_solutions.extend(item['solutions'])
        return Counter(all_solutions).most_common(3)

    def _get_top_keywords(self, items: List[Dict]) -> List[str]:
        """获取顶级关键词"""
        all_keywords = []
        for item in items:
            all_keywords.extend(item['keywords'])
        return Counter(all_keywords).most_common(5)

    def _calculate_commercial_potential(self, cluster: Dict) -> float:
        """计算商业潜力"""
        # 基于频次
        frequency_score = min(cluster['count'] / 50, 1.0)

        # 基于重要性
        importance_score = cluster['avg_importance']

        # 基于类别
        category_score = self._get_category_score(cluster['category'])

        # 综合评分
        return (frequency_score * 0.4 + importance_score * 0.3 + category_score * 0.3)

    def _get_category_score(self, category: str) -> float:
        """获取类别评分"""
        high_score_categories = ['效率工具', '工具软件', '赚钱方法']
        medium_score_categories = ['学习培训', '办公辅助', '创作设计']

        if category in high_score_categories:
            return 0.9
        elif category in medium_score_categories:
            return 0.6
        else:
            return 0.3

    def _generate_analysis_report(self, demand_stats: List[Dict]) -> str:
        """生成分析报告"""
        report = "=== AI需求分析报告 ===\n\n"

        report += f"共发现 {len(demand_stats)} 个高价值需求\n\n"

        for i, stat in enumerate(demand_stats, 1):
            report += f"{i}. {stat['category']} 类需求\n"
            report += f"   出现次数: {stat['count']}次\n"
            report += f"   商业潜力: {stat['commercial_potential']:.2f}\n"

            if stat['top_pain_points']:
                report += f"   主要痛点: {', '.join([p[0] for p in stat['top_pain_points']])}\n"

            if stat['top_solutions']:
                report += f"   用户期望: {', '.join([s[0] for s in stat['top_solutions']])}\n"

            report += "\n"

        return report