import os
from datetime import datetime

# 配置文件
class Config:
    # 数据库配置
    # 数据库配置（使用绝对路径，兼容Windows任务计划程序）
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    DB_PATH = os.path.join(BASE_DIR, "data", "demands.db")

    # 邮件配置（请替换为你的邮箱信息）
    EMAIL_CONFIG = {
        'smtp_server': 'smtp.qq.com',
        'smtp_port': 465,
        'sender': '3317284571@qq.com',
        'smtp_user': '3317284571@qq.com',
        'smtp_password': 'yvqkvtzmxqhtdeac',
        'receivers': ['3317284571@qq.com'],
        'subject': 'AI需求收集日报',
    }

    # 采集配置
    COLLECTION_CONFIG = {
        'collect_time': '11:00',
        'email_time': '12:00',
        'platforms': {
            'baidu_search': {
                'enabled': True,
                'keywords': [
                    # 求助类
                    '求助 推荐工具', '有没有好用的工具', '求推荐',
                    '怎么办', '求助', '求解答', '求帮助',
                    '求推荐软件', '有什么软件', '好用的软件',
                    
                    # 吐槽抱怨类
                    '太难用了', '坑死了', '崩溃', '垃圾软件',
                    '不好用', '麻烦', '效率低', '浪费时间',
                    '怎么这么难', '为什么这么麻烦',
                    
                    # 痛点类
                    '效率低怎么办', '太麻烦了', '有没有简单的方法',
                    '有没有更快捷的', '有没有免费的', '有没有替代',
                    '什么工具能', '用什么工具', '有没有工具',
                    
                    # 副业赚钱
                    '副业赚钱方法', '有什么靠谱的副业', '兼职推荐',
                    
                    # AI工具
                    'AI工具推荐', '免费AI工具', 'AI工具哪个好用',
                    
                    # 效率工具
                    '效率工具推荐', '办公神器', '提高效率'
                ],
                'delay': 3,
            }
        }
    }

    # 需求识别配置
    DEMAND_CONFIG = {
        'min_occurrence': 1,  # 最少出现次数（降低门槛，更容易识别需求）
        'similarity_threshold': 0.6,  # 相似度阈值（降低，更容易聚类相似内容）
        'min_raw_data_limit': 2000,  # 分析时使用的数据量
        'always_send_report': True  # 即使没有高重复需求也发送报告
    }

    # 日志配置
    LOG_CONFIG = {
        'level': 'INFO',
        'file': 'logs/app.log',
        'max_size': 10 * 1024 * 1024,  # 10MB
        'backup_count': 5
    }
