import re

# 读取文件
with open(r'E:\claude\ai-demand-collector\config.py', 'r', encoding='utf-8') as f:
    content = f.read()

# 定义新的keywords内容
new_keywords = """'keywords': [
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
                ],"""

# 使用正则表达式替换keywords部分
pattern = r"'keywords': \[.*?\],"
content = re.sub(pattern, new_keywords, content, flags=re.DOTALL)

# 写回文件
with open(r'E:\claude\ai-demand-collector\config.py', 'w', encoding='utf-8') as f:
    f.write(content)

print('修改成功')
