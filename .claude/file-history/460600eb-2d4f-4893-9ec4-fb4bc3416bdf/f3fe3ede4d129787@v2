#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
数据清洗Agent
"""

import re
import jieba
from typing import List, Dict, Any
from .base_agent import BaseAgent, ProcessingResult

class DataCleaningAgent(BaseAgent):
    """数据清洗Agent"""

    def __init__(self):
        super().__init__("DataCleaning")
        self.stopwords = self._load_stopwords()

    def _load_stopwords(self) -> set:
        """加载停用词"""
        stopwords = {
            '的', '了', '和', '是', '在', '我', '有', '和', '就', '不', '人', '都', '一',
            '个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有',
            '看', '好', '自己', '这', '那', '它', '他', '她', '们', '所', '以', '为',
            '可以', '这个', '那个', '什么', '怎么', '为什么', '哪里', '什么时候',
            '怎么样', '多少', '哪些', '第', '几', '哪', '谁', '什么', '怎么', '为什么',
            '哪里', '何时', '如何', '怎样', '不是', '没有', '还是', '但是', '因为',
            '所以', '如果', '这样', '那样', '现在', '然后', '还是', '只是', '还有'
        }
        return stopwords

    def process(self, input_data: List[Dict]) -> ProcessingResult:
        """
        处理原始数据
        input_data: [{'platform': str, 'content': str, 'author': str, ...}, ...]
        """
        try:
            cleaned_data = []

            for item in input_data:
                # 清洗文本
                cleaned_text = self._clean_text(item['content'])

                if cleaned_text:  # 只保留非空结果
                    cleaned_item = {
                        'platform': item['platform'],
                        'content': cleaned_text,
                        'original_content': item['content'],
                        'author': item.get('author', 'Unknown'),
                        'publish_date': item.get('publish_date'),
                        'processed_time': self._get_current_time(),
                        'cleaned_words': len(jieba.lcut(cleaned_text))
                    }
                    cleaned_data.append(cleaned_item)

            self.log(f"清洗完成，原始数据 {len(input_data)} 条，清洗后 {len(cleaned_data)} 条")

            return ProcessingResult(
                success=True,
                data=cleaned_data,
                message=f"成功清洗 {len(cleaned_data)} 条数据",
                confidence=min(1.0, len(cleaned_data) / max(1, len(input_data)))
            )

        except Exception as e:
            self.log(f"数据清洗失败: {e}", "error")
            return ProcessingResult(
                success=False,
                data=[],
                message=f"数据清洗失败: {str(e)}"
            )

    def _clean_text(self, text: str) -> str:
        """清洗单个文本"""
        # 去除URL
        text = re.sub(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', '', text)

        # 去除@用户名
        text = re.sub(r'@[^\s]+', '', text)

        # 去除话题标签
        text = re.sub(r'#[^\s]+', '', text)

        # 去除特殊字符，保留中文、英文、数字
        text = re.sub(r'[^\w\s一-鿿]', ' ', text)

        # 去多余空格
        text = re.sub(r'\s+', ' ', text).strip()

        # 中文分词并去停用词
        words = jieba.cut(text)
        words = [w for w in words if len(w) > 1 and w not in self.stopwords]

        return ' '.join(words)

    def _get_current_time(self):
        """获取当前时间"""
        from datetime import datetime
        return datetime.now().strftime('%Y-%m-%d %H:%M:%S')