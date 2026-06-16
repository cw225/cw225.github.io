# AI需求收集工具

## 简介
这是一个完全零成本的需求收集工具，每天自动从社交媒体平台收集用户需求，识别出重复出现的高价值需求，并通过邮件发送给你。

## 特点
- 🆓 完全免费
- 🚀 自动运行，每天定时采集
- 🎯 智能识别高价值需求（重复出现≥10次）
- 📧 自动邮件报告
- 💾 本地存储，数据安全

## 支持的平台
- 微博
- 知乎
- 小红书
- 抖音

## 环境要求
- Python 3.9+
- Chrome浏览器（用于小红书采集）
- Windows/Mac/Linux系统

## 安装步骤

### 1. 下载代码
```bash
git clone <repository-url>
cd ai-demand-collector
```

### 2. 安装依赖
```bash
pip install -r requirements.txt
```

### 3. 下载浏览器驱动
- Chrome用户：下载 [chromedriver](https://sites.google.com/chromium.org/driver/)
- 将chromedriver.exe放在项目根目录

### 4. 配置邮箱
编辑 `config.py` 文件，修改邮件配置：
```python
EMAIL_CONFIG = {
    'smtp_server': 'smtp.qq.com',
    'smtp_port': 587,
    'sender_email': 'your_email@qq.com',  # 你的QQ邮箱
    'email_password': 'your_authorization_code',  # 你的QQ邮箱授权码
    'recipients': ['your_email@qq.com']  # 接收邮件的地址
}
```

**获取QQ邮箱授权码：**
1. 登录QQ邮箱
2. 进入"设置" → "账户"
3. 找到"POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV服务"
4. 开启"IMAP/SMTP服务"
5. 生成授权码

### 5. 创建必要目录
```bash
mkdir -p data logs downloads
```

## 使用方法

### 测试模式
```bash
python run.py --test
```
这将测试所有功能，包括数据库连接、邮件发送等。

### 正常运行
```bash
python run.py
```
这将启动定时任务，每天自动执行。

### 手动执行任务
```bash
python run.py --task full    # 执行完整任务
python run.py --task collect # 只采集数据
python run.py --task analyze # 只分析需求
python run.py --task email   # 只发送邮件
```

## 定时任务
工具默认每天早上8点自动执行完整任务：
1. 采集各平台数据
2. 分析需求
3. 发送邮件报告

## 数据库
- 使用SQLite数据库
- 数据文件位置：`data/demands.db`
- 包含4个表：
  - raw_data：原始采集数据
  - demands：需求分析结果
  - demand_history：需求历史记录
  - logs：运行日志

## 邮件报告格式
- 主题：`【AI需求收集日报】YYYY年MM月DD日 - 发现XX个高价值需求`
- 内容：HTML格式，包含：
  - 统计信息
  - 热门需求排行
  - 需求出现次数
  - 商业价值评分
  - 来源平台

## 注意事项
1. 请妥善保管邮箱授权码
2. 确保网络连接正常
3. 工具会在本地运行，无需服务器
4. 定期检查日志文件，了解运行状态

## 常见问题

### Q: 为什么需要邮箱授权码？
A: 为了安全地发送邮件，QQ邮箱需要使用授权码而不是密码。

### Q: 如果采集的数据很少怎么办？
A: 可以调整采集参数，增加采集页数或关键词。

### Q: 工具会被封吗？
A: 工具已经采取了降频措施，但仍然有被封的风险。如被封，可以调整采集间隔。

### Q: 如何添加新的平台？
A: 在 `data_collector.py` 中添加新的采集方法，并在配置中启用。

## 技术支持
如有问题，请查看日志文件或联系开发者。

## 更新日志
- v1.0.0: 初始版本，支持4个平台的基本采集