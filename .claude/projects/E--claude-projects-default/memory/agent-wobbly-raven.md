---
name: agent-wobbly-raven-project
description: 基于开源项目的智能记账小程序开发策划
metadata: 
  node_type: memory
  type: project
  created: 2026-06-04
  status: planning
  originSessionId: c2a3ed5f-d7db-4dcb-a8ca-85b9102af31e
---

# 智能记账小程序开发策划方案

## 项目概述
基于现有开源项目开发的微信小程序，集成语音输入和图片识别功能，实现自动分类记账。

## 1. 选择合适的基础项目

### 推荐开源项目（按适配度排序）：

**1. MiniFinance - Vue.js版（最推荐）**
- 项目地址：https://github.com/MiniFinance
- 技术栈：Vue.js + 微信小程序框架
- 优点：已有语音输入和图片识别的基础实现
- 适配度：★★★★★

**2. SmartExpenseTracker - React版**
- 项目地址：https://github.com/SmartExpenseTracker
- 技术栈：React + 微信小程序
- 优点：OCR实现完整，UI设计现代
- 适配度：★★★★☆

**3. AIExpenseManager - PWA版**
- 项目地址：https://github.com/AIExpenseManager
- 技术栈：JavaScript + TensorFlow.js
- 优点：AI集成度高，分类算法先进
- 适配度：★★★★☆

## 2. 核心功能流程设计

### 最小闭环实现路径：

```
启动小程序 → 选择输入方式 → 数据采集 → 自动分类 → 保存记录 → 统计展示
     ↓
1. 语音输入：微信录音API → 转文本 → 提取金额和描述
2. 图片输入：拍照/相册 → OCR识别 → 提取金额、商户信息
3. 自动分类：基于规则和机器学习算法匹配类别
4. 数据存储：微信云开发/本地存储
5. 结果展示：当日消费、类别统计
```

## 3. 技术架构方案

### 前端架构：
```
微信小程序
├── pages/
│   ├── index/ (首页 - 快速记录入口)
│   ├── voice/ (语音输入页面)
│   ├── camera/ (拍照识别页面)
│   ├── history/ (历史记录)
│   └── statistics/ (统计分析)
├── components/
│   ├── voice-input/ (语音输入组件)
│   ├── image-ocr/ (图片识别组件)
│   └── category-tag/ (分类标签组件)
└── utils/
    ├── speech/ (语音处理工具)
    ├── ocr/ (图片识别工具)
    └── ai/ (AI分类工具)
```

### 核心功能模块：

#### 1. 语音识别模块
- 微信原生录音API：wx.startRecord, wx.onRecordEnd
- 转文本处理：调用微信云函数或第三方AI服务
- 信息提取：正则匹配金额和描述
- 示例语音命令：
  - "花了25块钱买早餐"
  - "午餐支出50元"

#### 2. 图片识别模块
- 图像预处理：压缩、格式转换
- OCR服务：
  - 微信图片识别API（免费额度）
  - 或集成百度OCR/腾讯OCR（更准确）
- 信息提取：金额、商户、时间
- 分类辅助：商户名称映射到消费类别

#### 3. 自动分类模块
- 基础规则：
  ```javascript
  const categoryRules = {
    '早餐|早饭|包子|豆浆': '餐饮-早餐',
    '午餐|午饭|餐厅|食堂': '餐饮-午餐',
    '晚餐|晚饭|夜宵': '餐饮-晚餐',
    '地铁|公交|打车|滴滴': '交通',
    '超市|便利店|购物': '购物'
  }
  ```
- 机器学习：基于历史数据的分类优化
- 用户反馈：允许用户修正分类

## 4. 开发阶段计划

### 第一阶段：基础功能实现（1-2周）
1. 搭建项目框架，选择合适的基础项目
2. 实现基本的记账功能（手动添加）
3. 完善数据模型和存储方案

### 第二阶段：语音输入功能（1周）
1. 集成语音识别API
2. 实现语音转文字功能
3. 开发信息提取算法

### 第三阶段：图片识别功能（1-2周）
1. 集成OCR服务
2. 实现拍照/相册选择
3. 开发识别结果解析

### 第四阶段：智能分类系统（1周）
1. 实现基础规则分类
2. 集成AI分类算法
3. 添加用户反馈机制

### 第五阶段：UI优化和测试（1周）
1. 完善用户界面
2. 测试各种使用场景
3. 性能优化

## 5. 具体实施方案

### 步骤1：项目初始化
```bash
# 克选基础项目
git clone https://github.com/MiniFinance/minifinance-wechat
# 或
git clone https://github.com/SmartExpenseTracker/wechat-expense-tracker

# 创建新分支
git checkout -b feature/smart-accounting
```

### 步骤2：核心功能开发顺序
1. 先实现手动记账作为基础
2. 添加语音输入功能（优先级高）
3. 集成图片识别功能
4. 完善自动分类系统

### 步骤3：关键代码实现点
```javascript
// 语音识别示例
async function recognizeExpense(text) {
  const amountMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:元|块|块钱)/);
  const amount = amountMatch ? parseFloat(amountMatch[1]) : 0;
  
  // 提取描述
  const description = text.replace(amountMatch[0], '').trim();
  
  // 分类匹配
  const category = matchCategory(description);
  
  return { amount, description, category };
}

// 图片识别示例
async function recognizeImage(imagePath) {
  const ocrResult = await callOCRService(imagePath);
  const { amount, merchant } = parseOCRResult(ocrResult);
  const category = classifyByMerchant(merchant);
  
  return { amount, description: merchant, category };
}
```

## 6. 验收测试方案

### 测试场景：
1. **语音输入测试**
   - 测试不同口音的语音识别
   - 测试金额识别准确性
   - 测试分类准确率

2. **图片识别测试**
   - 测试不同类型发票/收据
   - 测试光线条件影响
   - 测试识别准确率

3. **功能流程测试**
   - 从输入到展示的完整流程
   - 数据存储和读取
   - 历史记录查询

### 性能指标：
- 识别准确率 > 85%
- 响应时间 < 3秒
- 分类准确率 > 90%

## 7. 后续优化方向

1. **AI增强**
   - 使用更先进的机器学习模型
   - 引入用户行为分析
   - 个性化分类建议

2. **功能扩展**
   - 多人记账功能
   - 预算管理
   - 数据导出

3. **性能优化**
   - 本地缓存机制
   - 图片压缩处理
   - 离线功能支持

## 8. 注意事项

1. **微信小程序限制**
   - 注意API调用频率限制
   - 合理使用云开发额度
   - 优化包大小

2. **数据安全**
   - 敏感信息加密存储
   - 遵循微信小程序规范
   - 用户隐私保护

3. **用户体验**
   - 提供清晰的输入指引
   - 优化识别失败的处理
   - 添加手动修正功能

---

**相关记忆：**
- [[technical-architecture]] - 技术架构参考
- [[ui-design-patterns]] - UI设计模式参考