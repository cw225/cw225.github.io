import jieba
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from collections import Counter
import logging
from datetime import datetime

# 需求识别模式库 - 这些是中文互联网上典型的"需求表达"句式
DEMAND_PATTERNS = [
    r'求[推找荐][一2个款款条].{0,20}',
    r'推[荐荐推].{0,10}[给给]',
    r'有(没有|人|没有|谁|什么好的).{0,15}[推荐方法工具软件app]',
    r'需要[一个款款].{0,20}',
    r'想(要|找).{0,15}[工具软件方法app网站]',
    r'怎么.{0,10}(解决|办|弄|做|搞|提高|提升)',
    r'(如何|怎么|怎样).{0,8}(提高|提升|做|弄|搞|实现)',
    r'(有没有|求推荐|推荐下|求一款|有没有好的|跪求)',
    r'(求助|请问).{0,5}.{0,15}',
    r'(痛点|麻烦|问题|不好用|难用|太慢|太贵)',
    r'(免费|便宜|省钱|优惠|薅羊毛).{0,10}',
    r'(神器|必备|宝藏|实用|真香).{0,5}',
    r'(一键|自动|批量|快速).{0,10}',
    r'(效率|省时|节省时间|提高效率).{0,5}',
    r'(副业|赚钱|搞钱|小成本|创业|月入).{0,5}',
    r'(办公神器|摸鱼|打工人|上班).{0,5}',
    r'(ai|AI|人工智能|ChatGPT|gpt).{0,10}',
]

# 需求类别关键词映射
DEMAND_CATEGORY_MAP = {
    'AI工具': ['ai', 'chatgpt', '人工智能', 'gpt', '大模型', 'ai工具', 'ai写', 'ai翻译', 'ai生成'],
    '办公效率': ['办公', '效率', 'excel', 'ppt', '文档', 'word', '表格', '办公神器', '工作效率', '整理数据'],
    '自动化/批处理': ['自动', '自动化', '批量', '一键', '脚本', '批量处理', '自动生成'],
    '省钱/优惠': ['省钱', '便宜', '免费', '优惠', '薅羊毛', '性价比', '太贵'],
    '副业/赚钱': ['副业', '赚钱', '搞钱', '小成本', '创业', '月入', '兼职', '被动收入'],
    '时间管理': ['时间管理', '作息', '效率', '拖延', '计划', '日程'],
    '学习/教程': ['学习', '教程', '自学', '入门', '怎么学', '学习方法'],
    '翻译/语言': ['翻译', '翻译工具', '英语', '英文', '外文', '语言'],
    '写作/文案': ['写作', '文案', '内容', '写文章', '小红书', '公众号', '文案生成'],
    '工具/软件': ['工具', '软件', 'app', '网站', '工具推荐', '软件推荐'],
    '数据处理': ['数据', '数据处理', '数据分析', 'excel', '表格', 'csv', '数据整理'],
    '设计/图片': ['设计', '图片', '作图', '修图', 'p图', 'ps', '海报'],
}


class DemandAnalyzer:
    def __init__(self, db):
        self.db = db
        self.stopwords = self._load_stopwords()
        self._patterns = [re.compile(p, re.IGNORECASE) for p in DEMAND_PATTERNS]

    def _load_stopwords(self):
        """加载停用词"""
        stopwords = {
            '的', '了', '和', '是', '在', '我', '有', '就', '不', '人', '都', '一', '个',
            '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看',
            '好', '自己', '这', '那', '它', '他', '她', '们', '所', '以', '为', '可以',
            '这个', '那个', '什么', '怎么', '为什么', '哪里', '什么时候', '怎么样',
            '多少', '哪些', '第', '几', '哪', '谁', '如何', '怎样', '一下', '一个',
            '一下', '真的', '非常', '比较', '觉得', '感觉', '就是', '这样', '那样',
            '还有', '我们', '你们', '他们', '现在', '之前', '之后', '因为', '所以'
        }
        return stopwords

    def preprocess_text(self, text):
        """文本预处理"""
        text = re.sub(r'[^\w\s\u4e00-\u9fff]', ' ', text)
        text = re.sub(r'\s+', ' ', text).strip()
        words = jieba.cut(text)
        words = [w for w in words if len(w) > 1 and w not in self.stopwords]
        return ' '.join(words)

    def _match_demand_patterns(self, text):
        """匹配需求模式，返回匹配到的模式数量和具体匹配项"""
        matches = []
        for pattern in self._patterns:
            found = pattern.findall(text)
            if found:
                for item in found:
                    # findall可能返回字符串或元组（当pattern有捕获组时）
                    if isinstance(item, tuple):
                        for x in item:
                            s = str(x).strip()
                            if s:
                                matches.append(s)
                    else:
                        s = str(item).strip()
                        if s:
                            matches.append(s)
        # 去重
        unique_matches = list(set(matches))
        return len(unique_matches), unique_matches[:3]

    def _categorize_demand(self, text):
        """根据关键词给需求分类"""
        text_lower = text.lower()
        scores = {}
        for category, keywords in DEMAND_CATEGORY_MAP.items():
            count = sum(1 for kw in keywords if kw in text_lower)
            if count > 0:
                scores[category] = count
        if scores:
            return max(scores.items(), key=lambda x: x[1])[0]
        return '其他需求'

    def analyze_demands(self):
        """
        改进版需求分析：双通道识别
        通道1: 需求模式匹配（语义关键词）
        通道2: TF-IDF聚类（内容相似性）
        """
        logging.info("开始分析需求...")

        # 获取更多原始数据
        raw_data = self.db.get_raw_data(limit=3000)

        if not raw_data:
            logging.warning("没有原始数据可以分析")
            return []

        logging.info(f"共获取 {len(raw_data)} 条原始数据")

        # ====== 通道1: 需求模式匹配（更精准识别真实需求） ======
        demand_items = []
        for item in raw_data:
            content = item['content']
            if not content or len(content.strip()) < 8:
                continue

            # 匹配需求模式
            match_count, matches = self._match_demand_patterns(content)

            # 至少匹配到1个模式，或者内容较长，视为需求候选
            if match_count >= 1 or len(content) > 40:
                category = self._categorize_demand(content)
                processed = self.preprocess_text(content)
                if processed:
                    demand_items.append({
                        'original': content,
                        'processed': processed,
                        'platform': item['platform'],
                        'category': category,
                        'match_score': match_count,
                        'matches': matches,
                    })

        logging.info(f"通道1: 识别出 {len(demand_items)} 条需求候选")

        # ====== 通道2: TF-IDF聚类（将相似需求聚合） ======
        demands = []
        try:
            if demand_items and len(demand_items) >= 2:
                corpus = [item['processed'] for item in demand_items]

                # 使用更好的TF-IDF参数
                try:
                    vectorizer = TfidfVectorizer(
                        max_features=1500,
                        min_df=1,
                        max_df=0.95,
                        ngram_range=(1, 2)
                    )
                    tfidf_matrix = vectorizer.fit_transform(corpus)
                    similarity_matrix = cosine_similarity(tfidf_matrix)

                    # 聚类
                    clusters = self._cluster_demands(demand_items, similarity_matrix, threshold=0.5)

                    # 从聚类生成需求
                    for cluster in clusters:
                        if cluster['count'] >= 1:
                            representative = cluster['texts'][0][:100]
                            normalized = f"[{cluster['category']}] {representative}"
                            original_samples = ' | '.join(t[:150] for t in cluster['texts'][:3])

                            demands.append({
                                'normalized_content': normalized,
                                'original_text': original_samples,
                                'count': cluster['count'],
                                'platforms': cluster['platforms'],
                                'similarity_score': cluster.get('avg_similarity', 0.5),
                                'score': self._calculate_individual_score(cluster),
                                'category': cluster['category'],
                            })

                except Exception as e:
                    logging.warning(f"TF-IDF聚类失败，回退到简单模式: {e}")
                    demands = self._simple_category_aggregate(demand_items)
            else:
                demands = self._simple_category_aggregate(demand_items)

        except Exception as e:
            logging.error(f"需求分析主流程出错: {e}")
            demands = self._simple_category_aggregate(demand_items)

        # ====== 保存到数据库 ======
        saved = 0
        for demand in demands:
            try:
                self.db.add_demand(
                    normalized_content=demand['normalized_content'],
                    original_content=demand.get('original_text', demand['normalized_content']),
                    platform=str(demand.get('platforms', [])),
                    score=demand.get('score', 0.5)
                )
                saved += 1
            except Exception as e:
                logging.debug(f"保存需求失败: {e}")
                continue

        logging.info(f"需求分析完成，共识别出 {len(demands)} 个需求，成功保存 {saved} 个")
        return demands

    def _simple_category_aggregate(self, demand_items):
        """简单聚合（按category分组）"""
        category_counter = Counter()
        category_texts = {}
        category_platforms = {}

        for item in demand_items:
            cat = item['category']
            category_counter[cat] += 1
            if cat not in category_texts:
                category_texts[cat] = []
                category_platforms[cat] = []
            category_texts[cat].append(item['original'])
            if item['platform'] not in category_platforms[cat]:
                category_platforms[cat].append(item['platform'])

        result = []
        for category, count in category_counter.most_common():
            if count < 1:
                continue
            sample_texts = category_texts[category][:5]
            result.append({
                'normalized_content': f"[{category}] 共{count}条讨论",
                'original_text': ' | '.join(t[:120] for t in sample_texts),
                'count': count,
                'platforms': category_platforms[category],
                'similarity_score': 0.6,
                'score': min(count * 0.3 + len(category_platforms[category]) * 0.5, 10),
                'category': category,
            })
        return result

    def _cluster_demands(self, items, similarity_matrix, threshold=0.5):
        """改进版聚类 - 同时考虑文本相似度和category"""
        clusters = []
        visited = set()

        for i in range(len(items)):
            if i in visited:
                continue

            similar_indices = [i]
            sim_scores = []
            for j in range(len(items)):
                if j in visited:
                    continue
                sim = similarity_matrix[i][j] if i != j else 1.0
                if items[i]['category'] == items[j]['category']:
                    sim += 0.15
                if sim >= threshold and j not in visited:
                    similar_indices.append(j)
                    sim_scores.append(sim)

            for idx in similar_indices:
                visited.add(idx)

            cluster_texts = [items[idx]['original'] for idx in similar_indices]
            cluster_platforms = list(set(items[idx]['platform'] for idx in similar_indices))
            category = items[i]['category']
            avg_sim = sum(sim_scores) / len(sim_scores) if sim_scores else 0.5

            clusters.append({
                'texts': cluster_texts,
                'count': len(similar_indices),
                'platforms': cluster_platforms,
                'category': category,
                'avg_similarity': avg_sim,
            })

        clusters.sort(key=lambda c: c['count'], reverse=True)
        return clusters

    def _calculate_individual_score(self, cluster):
        """计算单个簇的评分"""
        score = 0.0
        count = cluster['count']
        platform_count = len(cluster['platforms'])
        avg_sim = cluster.get('avg_similarity', 0.5)

        score += min(count * 0.3, 5)
        score += min(platform_count * 0.7, 3)
        score += min(avg_sim * 3, 2)

        return round(min(score, 10), 2)

    def _calculate_scores(self, demands):
        """（保留兼容）批量评分"""
        for demand in demands:
            demand['score'] = self._calculate_individual_score(demand)
        demands.sort(key=lambda x: x['score'], reverse=True)
        return demands

    def get_top_demands(self, limit=30):
        """获取高频需求（直接从数据库查询）"""
        repeated_demands = self.db.get_repeated_demands()
        sorted_demands = sorted(repeated_demands, key=lambda x: x.get('occurrence_count', 0), reverse=True)
        return sorted_demands[:limit]
