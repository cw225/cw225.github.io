# 多模态记账助手Agent开发计划

## Context
基于现有记账Agent项目，开发一个支持语音识别、图片识别和自然语言交互的多模态记账助手。这是一个从0到1的完整项目开发流程。

## 详细开发步骤（从打开电脑开始）

### 第一步：项目准备（第1天）

#### 1.1 创建项目目录
```bash
# 打开终端，创建项目结构
mkdir multimodal-accountant
cd multimodal-accountant
mkdir src data tests docs
mkdir src/audio src/image src/utils
```

#### 1.2 虚拟环境设置
```bash
# 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Linux/Mac
# 或 venv\Scripts\activate  # Windows

# 安装基础依赖
pip install -r requirements.txt
```

#### 1.3 创建项目配置文件
```python
# config.py
import os

# API配置
API_KEYS = {
    'openai': os.getenv('OPENAI_API_KEY', ''),
    'anthropic': os.getenv('ANTHROPIC_API_KEY', ''),
}

# 数据存储配置
DATA_DIR = 'data'
AUDIO_DIR = os.path.join(DATA_DIR, 'audio')
IMAGE_DIR = os.path.join(DATA_DIR, 'images')
TRANSACTION_FILE = os.path.join(DATA_DIR, 'transactions.json')

# 支持的文件类型
SUPPORTED_AUDIO_FORMATS = ['.wav', '.mp3', '.m4a', '.flac']
SUPPORTED_IMAGE_FORMATS = ['.jpg', '.jpeg', '.png', '.webp']

# 模型配置
WHISPER_MODEL = "base"  # tiny, base, small, medium, large
```

### 第二步：技术栈选择（第1天）

#### 2.1 核心依赖库
```python
# requirements.txt
# 语音识别
openai-whisper  # 语音转文本
pydub  # 音频处理

# 图像识别
pytesseract  # OCR文字识别
Pillow  # 图像处理
opencv-python  # 图像处理

# AI服务
openai  # GPT-4 API
anthropic  # Claude API

# 数据处理
pandas  # 数据分析
matplotlib  # 图表生成
seaborn  # 数据可视化

# 音频处理
sounddevice  # 录音
pygame  # 播放音频
```

#### 2.2 识别服务选择
- **语音识别**：Whisper（本地部署）或 OpenAI Whisper API
- **图片识别**：pytesseract（OCR）或 GPT-4V（视觉理解）
- **文本理解**：GPT-4 或 Claude

### 第三步：架构设计（第2天）

#### 3.1 系统架构图
```
多模态记账助手
├── 输入层
│   ├── 语音输入
│   ├── 图片输入  
│   └── 文本输入
├── 识别层
│   ├── 语音识别模块
│   ├── 图片识别模块
│   └── 文本理解模块
├── 处理层
│   ├── 数据提取模块
│   └── Agent决策模块
└── 输出层
    ├── 数据存储
    ├── 结果展示
    └── 反馈输出
```

#### 3.2 核心类设计
```python
# multimodal_agent.py
class MultimodalAccountantAgent:
    def __init__(self):
        self.voice_recognizer = VoiceRecognizer()
        self.image_recognizer = ImageRecognizer()
        self.text_processor = TextProcessor()
        self.transaction_manager = TransactionManager()
    
    def process_input(self, input_type, input_data):
        """处理多模态输入"""
        pass

class VoiceRecognizer:
    """语音识别模块"""
    def transcribe_audio(self, audio_path):
        pass

class ImageRecognizer:
    """图片识别模块"""
    def extract_text_from_image(self, image_path):
        pass
    def understand_image(self, image_path):
        pass

class TextProcessor:
    """文本理解模块"""
    def parse_transaction(self, text):
        pass

class TransactionManager:
    """交易数据管理"""
    def add_transaction(self, transaction_data):
        pass
    def get_transactions(self):
        pass
```

### 第四步：模块开发（第3-5天）

#### 4.1 语音识别模块开发
```python
# src/audio/voice_recognizer.py
import whisper
import os
from pydub import AudioSegment
import sounddevice as sd
import tempfile

class VoiceRecognizer:
    def __init__(self, model_name="base"):
        self.model = whisper.load_model(model_name)
        self.is_recording = False
    
    def record_audio(self, duration=5, sample_rate=16000):
        """录音功能"""
        print("开始录音...")
        audio_data = sd.rec(int(duration * sample_rate), 
                          samplerate=sample_rate, 
                          channels=1, 
                          dtype='float32')
        sd.wait()
        print("录音结束")
        
        # 保存为临时文件
        temp_file = tempfile.NamedTemporaryFile(suffix=".wav", delete=False)
        temp_filename = temp_file.name
        temp_file.close()
        
        # 保存音频
        sf.write(temp_filename, audio_data, sample_rate)
        return temp_filename
    
    def transcribe_file(self, audio_path):
        """转录音频文件"""
        if not os.path.exists(audio_path):
            raise FileNotFoundError(f"音频文件不存在: {audio_path}")
        
        # 音频格式转换
        audio = AudioSegment.from_file(audio_path)
        wav_path = audio_path.replace(os.path.splitext(audio_path)[1], '.wav')
        audio.export(wav_path, format="wav")
        
        # 使用Whisper转录
        result = self.model.transcribe(wav_path, language="zh")
        
        # 清理临时文件
        if wav_path != audio_path:
            os.remove(wav_path)
        
        return result["text"]
    
    def real_time_transcribe(self):
        """实时语音识别"""
        pass
```

#### 4.2 图片识别模块开发
```python
# src/image/image_recognizer.py
import pytesseract
from PIL import Image, ImageEnhance
import cv2
import numpy as np
import os
import openai
from config import API_KEYS

class ImageRecognizer:
    def __init__(self):
        self.tesseract_config = '--oem 3 --psm 6'
    
    def preprocess_image(self, image_path):
        """图像预处理"""
        # 读取图像
        img = cv2.imread(image_path)
        if img is None:
            raise FileNotFoundError(f"图像文件不存在: {image_path}")
        
        # 转换为灰度图
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # 增强对比度
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
        enhanced = clahe.apply(gray)
        
        # 降噪
        denoised = cv2.fastNlMeansDenoising(enhanced)
        
        return denoised
    
    def extract_text_ocr(self, image_path):
        """OCR提取文字"""
        try:
            # 预处理图像
            processed_img = self.preprocess_image(image_path)
            
            # 使用Tesseract提取文字
            text = pytesseract.image_to_string(processed_img, 
                                             lang='chi_sim+eng',
                                             config=self.tesseract_config)
            
            return text.strip()
        except Exception as e:
            print(f"OCR识别失败: {e}")
            return ""
    
    def understand_image_with_gpt4v(self, image_path):
        """使用GPT-4V理解图像内容"""
        try:
            client = openai.OpenAI(api_key=API_KEYS['openai'])
            
            with open(image_path, "rb") as image_file:
                response = client.chat.completions.create(
                    model="gpt-4-vision-preview",
                    messages=[
                        {
                            "role": "user",
                            "content": [
                                {"type": "text", "text": """这是一张图片，可能包含购物小票、收据或其他交易凭证。
请识别并提取以下信息：
1. 总金额（如果有）
2. 交易类型（收入/支出）
3. 交易时间（如果有）
4. 交易描述（如商品名称、商家等）
5. 其他相关信息

请用JSON格式返回：{"amount": 金额, "type": "income/expense", "description": 描述, "date": 日期}"""},
                                {"type": "image_url", "image_url": {"url": f"file://{os.path.abspath(image_path)}"}}
                            ]
                        }
                    ],
                    max_tokens=300
                )
                
                return response.choices[0].message.content
        except Exception as e:
            print(f"GPT-4V识别失败: {e}")
            return None
```

#### 4.3 多模态处理核心
```python
# src/multimodal_agent.py
from .audio.voice_recognizer import VoiceRecognizer
from .image.image_recognizer import ImageRecognizer
from .text.text_processor import TextProcessor
from .transaction.transaction_manager import TransactionManager
import json

class MultimodalAccountantAgent:
    def __init__(self):
        self.voice_recognizer = VoiceRecognizer()
        self.image_recognizer = ImageRecognizer()
        self.text_processor = TextProcessor()
        self.transaction_manager = TransactionManager()
        
        print("多模态记账助手已初始化！")
        print("支持：")
        print("1. 语音输入：说出您的收支情况")
        print("2. 图片输入：拍摄小票或收据")
        print("3. 文本输入：输入文字描述")
    
    def process_voice_input(self, audio_path=None, duration=5):
        """处理语音输入"""
        try:
            if audio_path is None:
                # 录音
                audio_path = self.voice_recognizer.record_audio(duration)
            
            # 语音转文字
            text = self.voice_recognizer.transcribe_file(audio_path)
            print(f"语音识别结果：{text}")
            
            # 解析交易信息
            transaction = self.text_processor.parse_transaction(text)
            
            # 添加到交易记录
            result = self.transaction_manager.add_transaction(transaction)
            
            # 清理临时文件
            if audio_path and audio_path.startswith("/tmp"):
                os.remove(audio_path)
            
            return result
            
        except Exception as e:
            print(f"语音处理失败：{e}")
            return None
    
    def process_image_input(self, image_path):
        """处理图片输入"""
        try:
            # OCR提取文字
            ocr_text = self.image_recognizer.extract_text_ocr(image_path)
            print(f"OCR识别结果：{ocr_text}")
            
            # GPT-4V理解图像
            gpt4v_result = self.image_recognizer.understand_image_with_gpt4v(image_path)
            print(f"GPT-4V理解结果：{gpt4v_result}")
            
            # 解析交易信息
            if gpt4v_result:
                transaction = self.text_processor.parse_transaction(gpt4v_result)
            else:
                transaction = self.text_processor.parse_transaction(ocr_text)
            
            # 添加到交易记录
            result = self.transaction_manager.add_transaction(transaction)
            
            return result
            
        except Exception as e:
            print(f"图片处理失败：{e}")
            return None
    
    def process_text_input(self, text):
        """处理文本输入"""
        try:
            transaction = self.text_processor.parse_transaction(text)
            result = self.transaction_manager.add_transaction(transaction)
            return result
        except Exception as e:
            print(f"文本处理失败：{e}")
            return None
    
    def interactive_mode(self):
        """交互式模式"""
        print("\n=== 多模态记账助手 ===")
        print("选择输入方式：")
        print("1. 语音输入（录音5秒）")
        print("2. 图片输入（选择图片文件）")
        print("3. 文本输入（输入文字）")
        print("4. 查看记录")
        print("5. 退出")
        
        while True:
            choice = input("\n请选择 (1-5): ")
            
            if choice == '1':
                print("准备录音...")
                result = self.process_voice_input(duration=5)
                if result:
                    print(f"✅ 已记录：{result['description']} - {result['amount']}元")
            
            elif choice == '2':
                from tkinter import filedialog
                import tkinter as tk
                
                root = tk.Tk()
                root.withdraw()
                file_path = filedialog.askopenfilename(
                    title="选择图片",
                    filetypes=[("Image files", "*.jpg *.jpeg *.png *.webp")]
                )
                
                if file_path:
                    result = self.process_image_input(file_path)
                    if result:
                        print(f"✅ 已记录：{result['description']} - {result['amount']}元")
            
            elif choice == '3':
                text = input("请输入收支描述：")
                result = self.process_text_input(text)
                if result:
                    print(f"✅ 已记录：{result['description']} - {result['amount']}元")
            
            elif choice == '4':
                self.show_transactions()
            
            elif choice == '5':
                print("感谢使用！")
                break
    
    def show_transactions(self):
        """显示交易记录"""
        transactions = self.transaction_manager.get_transactions()
        
        if not transactions:
            print("\n暂无交易记录")
            return
        
        print("\n=== 交易记录 ===")
        for trans in transactions:
            type_text = "收入" if trans['type'] == 'income' else "支出"
            print(f"{trans['date']} | {type_text} | {trans['category']} | {trans['amount']}元 | {trans['description']}")
```

### 第五步：文本理解模块（第6天）

```python
# src/text/text_processor.py
import re
import json
from datetime import datetime

class TextProcessor:
    def __init__(self):
        self.categories = {
            '收入': ['工资', '奖金', '投资收益', '兼职', '其他收入'],
            '支出': ['餐饮', '交通', '购物', '娱乐', '住房', '医疗', '教育', '其他支出']
        }
    
    def parse_transaction(self, text):
        """从文本中解析交易信息"""
        text = text.strip()
        
        # 提取金额
        amount = self._extract_amount(text)
        if not amount:
            raise ValueError("无法识别金额")
        
        # 判断类型
        trans_type = self._determine_type(text)
        
        # 提取描述
        description = self._extract_description(text, trans_type)
        
        # 确定类别
        category = self._determine_category(text, trans_type)
        
        return {
            'amount': amount,
            'type': trans_type,
            'description': description,
            'category': category,
            'date': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
    
    def _extract_amount(self, text):
        """提取金额"""
        # 匹配数字格式
        patterns = [
            r'(\d+(?:\.\d{1,2})?)',  # 基本数字
            r'(\d+)\s*元',           # 带元的数字
            r'总计?\s*(\d+(?:\.\d{1,2})?)',  # 总计
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text)
            if match:
                return float(match.group(1))
        
        return None
    
    def _determine_type(self, text):
        """判断收入或支出"""
        income_keywords = ['收入', '赚', '赚了', '收到', '获得', '工资', '奖金']
        expense_keywords = ['支出', '花', '花了', '消费', '购买', '买', '付']
        
        if any(keyword in text for keyword in income_keywords):
            return 'income'
        elif any(keyword in text for keyword in expense_keywords):
            return 'expense'
        else:
            return 'expense'  # 默认为支出
    
    def _extract_description(self, text, trans_type):
        """提取描述"""
        # 移除金额相关内容
        cleaned = re.sub(r'\d+(?:\.\d{1,2})?元?', '', text)
        
        # 移除类型相关词汇
        if trans_type == 'income':
            cleaned = re.sub(r'(收入|赚|赚了|收到|获得|工资|奖金)', '', cleaned)
        else:
            cleaned = re.sub(r'(支出|花|花了|消费|购买|买|付)', '', cleaned)
        
        return cleaned.strip() or "未描述"
    
    def _determine_category(self, text, trans_type):
        """确定类别"""
        if trans_type == 'income':
            for category in self.categories['收入']:
                if category in text:
                    return category
            return '其他收入'
        else:
            for category in self.categories['支出']:
                if category in text:
                    return category
            return '其他支出'
```

### 第六步：数据管理模块（第7天）

```python
# src/transaction/transaction_manager.py
import json
import os
from datetime import datetime

class TransactionManager:
    def __init__(self, data_file="data/transactions.json"):
        self.data_file = data_file
        self.transactions = []
        self.load_data()
        
        # 确保数据目录存在
        os.makedirs(os.path.dirname(data_file), exist_ok=True)
    
    def load_data(self):
        """加载交易数据"""
        if os.path.exists(self.data_file):
            try:
                with open(self.data_file, 'r', encoding='utf-8') as f:
                    self.transactions = json.load(f)
            except:
                self.transactions = []
    
    def save_data(self):
        """保存交易数据"""
        with open(self.data_file, 'w', encoding='utf-8') as f:
            json.dump(self.transactions, f, ensure_ascii=False, indent=2)
    
    def add_transaction(self, transaction_data):
        """添加交易记录"""
        # 生成ID
        transaction_id = len(self.transactions) + 1
        transaction = {
            'id': transaction_id,
            'date': transaction_data.get('date', datetime.now().strftime('%Y-%m-%d %H:%M:%S')),
            'amount': transaction_data['amount'],
            'type': transaction_data['type'],
            'description': transaction_data['description'],
            'category': transaction_data['category']
        }
        
        self.transactions.append(transaction)
        self.save_data()
        return transaction
    
    def get_transactions(self):
        """获取所有交易记录"""
        return self.transactions
    
    def get_summary(self):
        """获取统计摘要"""
        income = sum(t['amount'] for t in self.transactions if t['type'] == 'income')
        expense = sum(t['amount'] for t in self.transactions if t['type'] == 'expense')
        balance = income - expense
        
        return {
            'income': income,
            'expense': expense,
            'balance': balance,
            'count': len(self.transactions)
        }
```

### 第七步：主程序和入口（第8天）

```python
# src/main.py
from multimodal_agent import MultimodalAccountantAgent
import sys
import os

def main():
    """主程序入口"""
    print("🚀 启动多模态记账助手...")
    
    # 检查依赖
    try:
        import whisper
        import pytesseract
        print("✅ 依赖检查通过")
    except ImportError as e:
        print(f"❌ 缺少依赖：{e}")
        print("请运行: pip install -r requirements.txt")
        return
    
    # 创建Agent实例
    agent = MultimodalAccountantAgent()
    
    # 运行交互模式
    agent.interactive_mode()

if __name__ == "__main__":
    main()
```

### 第八步：部署和使用（第9天）

#### 8.1 使用说明文档
```markdown
# 多模态记账助手使用指南

## 安装步骤
1. 克隆项目
2. 安装依赖：pip install -r requirements.txt
3. 下载模型：whisper download base

## 使用方法
python src/main.py

## 支持的功能
- 语音输入：点击录音按钮，说出收支情况
- 图片输入：拍摄或选择小票、收据图片
- 文本输入：直接输入文字描述
- 查看记录：显示所有交易历史
```

#### 8.2 快速启动脚本
```bash
# start.sh
#!/bin/bash
# 激活虚拟环境
source venv/bin/activate

# 启动应用
python src/main.py
```

## 测试计划

### 单元测试
```python
# tests/test_voice_recognizer.py
import unittest
from src.audio.voice_recognizer import VoiceRecognizer

class TestVoiceRecognizer(unittest.TestCase):
    def setUp(self):
        self.recognizer = VoiceRecognizer()
    
    def test_transcribe_file(self):
        # 测试文件转录
        pass

# tests/test_image_recognizer.py
import unittest
from src.image.image_recognizer import ImageRecognizer

class TestImageRecognizer(unittest.TestCase):
    def setUp(self):
        self.recognizer = ImageRecognizer()
    
    def test_extract_text(self):
        # 测试OCR文字提取
        pass
```

### 集成测试
1. 测试语音到文字的完整流程
2. 测试图片到文字的完整流程
3. 测试多模态输入的处理一致性
4. 测试数据存储和读取

## 部署和发布

### 本地部署
1. 完整安装所有依赖
2. 测试所有功能
3. 打包成可执行文件（PyInstaller）
4. 分享给朋友测试

### 云端部署（可选）
1. 部署到Heroku或Vercel
2. 使用云存储（如AWS S3）
3. 设置API密钥管理

## 成本控制

### 开发阶段
- 语音识别：使用Whisper本地模型（免费）
- 图片OCR：使用Tesseract（免费）
- 高级理解：使用免费额度或本地模型

### 生产阶段
- Whisper API：约$0.006/分钟
- GPT-4V：约$0.01/张图片
- 总成本：极低（月成本<$10）

这个项目展示了从想法到落地的完整开发流程，涵盖了多模态AI应用的核心技术栈。