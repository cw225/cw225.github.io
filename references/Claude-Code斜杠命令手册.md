# Claude Code 斜杠命令（Slash Commands）完整参考手册

> 版本：2026年6月 | 在交互会话中输入 `/` 即可查看所有可用命令，输入 `/` + 字母可实时筛选。

---

## 一、会话管理类

| 命令 | 别名 | 用途 |
|------|------|------|
| `/help` | — | 显示所有可用命令及说明 |
| `/clear` | `/reset`、`/new` | 清空对话历史，释放上下文 |
| `/compact [说明]` | — | 压缩对话历史，保留关键信息 |
| `/resume [会话名]` | `/continue` | 恢复指定历史会话 |
| `/rewind` | `/checkpoint` | 回滚对话与代码到指定节点 |
| `/branch [名称]` | `/fork` | 从当前节点创建对话分支 |
| `/export [文件名]` | — | 导出当前对话为 Markdown 文件 |
| `/rename [名称]` | — | 重命名当前会话 |
| `/exit` | `/quit` | 退出 Claude Code |

### `/compact` vs `/clear` 选择策略

| 场景 | 推荐 |
|------|------|
| 上下文快满，但需保留项目背景 | `/compact` |
| 切换到完全不相关的新任务 | `/clear` |

---

## 二、上下文与资源管理类

| 命令 | 用途 |
|------|------|
| `/context` | 彩色网格可视化当前上下文使用情况 |
| `/cost` | 显示当前会话 Token 用量统计 |
| `/usage` | 查看套餐用量和速率限制状态 |
| `/memory` | 查看/编辑 CLAUDE.md 记忆文件 |
| `/status` | 显示会话状态（版本、模型、连接状态） |
| `/tasks` | 查看当前任务分解列表 |
| `/todos` | 查看/管理待办事项 |

---

## 三、配置与账户类

| 命令 | 用途 |
|------|------|
| `/init` | 初始化项目，生成 CLAUDE.md 指南文件 |
| `/config` | 打开设置界面（配置选项卡） |
| `/model` | 选择或切换 AI 模型 |
| `/permissions` | 查看或更新权限设置 |
| `/login` | 切换 Anthropic 账户 |
| `/logout` | 退出当前账户 |
| `/doctor` | 诊断 Claude Code 安装状态 |
| `/terminal-setup` | 安装 Shift+Enter 换行快捷键 |
| `/vim` | 进入 Vim 模式 |

---

## 四、代码审查与质量类

| 命令 | 别名 | 用途 |
|------|------|------|
| `/review` | — | 请求代码审查 |
| `/diff` | — | 打开交互式差异查看器 |
| `/security-review` | — | 安全审查，分析当前分支待提交更改 |
| `/simplify [说明]` | — | 并行启动 3 个 Agent 审查代码（复用性、质量、效率） |
| `/autofix-pr [提示]` | — | 启动云端 Agent，CI 失败时自动推送修复 |
| `/pr_comments` | — | 查看 Pull Request 评论 |
| `/ultrareview` | — | 云端多 Agent 代码审查 |

---

## 五、批量操作与自动化类

| 命令 | 用途 |
|------|------|
| `/batch <指令>` | 大规模代码改造，自动拆解为 5~30 个独立 Agent 并行执行 |
| `/agents` | 管理自定义 AI 子 Agent |
| `/plugin [操作]` | 管理插件 |
| `/mcp` | 管理 MCP 服务器连接 |

---

## 六、日程与项目管理类

| 命令 | 用途 |
|------|------|
| `/schedule [时间] [任务]` | 安排定时任务 |
| `/scheduled [操作]` | 管理已安排的任务 |
| `/release` | 创建新版本发布 |

---

## 七、主题与样式类

| 命令 | 用途 |
|------|------|
| `/theme` | 自定义终端主题 |
| `/styleguide` | 定义代码生成时的格式偏好 |
| `/output-style` | 创建/应用预设的输出风格 |

---

## 八、输出与协作类

| 命令 | 用途 |
|------|------|
| `/report` | 生成项目报告 |
| `/recap` | 一句话摘要当前会话进度 |
| `/notify` | 配置后台任务完成通知 |
| `/add-dir` | 添加额外工作目录 |
| `/bug` | 报告 Bug（发送对话到 Anthropic） |

---

## 九、工具相关类

| 命令 | 用途 |
|------|------|
| `/idea` | 生成创意方案或设计思路 |
| `/web-search` | 联网搜索获取最新信息 |
| `/web-fetch` | 抓取指定网页内容 |

---

## 常用实战示例

### 压缩上下文并保留关键信息
```
/compact 重点保留认证模块和数据库设计的决策
```

### 批量迁移代码框架
```
/batch migrate src/ from JavaScript to TypeScript
```

### 创建分支探索不同方案
```
/branch 试试用 Redis 替代内存缓存的方案
```

### 恢复指定会话
```
/resume 昨天的重构任务
```

---

## 自定义斜杠命令

你还可以创建自己的 `/` 命令：

**项目级命令**（团队共享，位于 `.claude/commands/`）：
```bash
mkdir -p .claude/commands
echo "审查此代码的安全漏洞：" > .claude/commands/security-review.md
```

**个人命令**（所有项目通用，位于 `~/.claude/commands/`）：
```bash
mkdir -p ~/.claude/commands
echo "分析此代码的性能问题并提出优化建议：" > ~/.claude/commands/optimize.md
```

支持参数传递：`$ARGUMENTS`（所有参数）、`$1`、`$2`...（按位置获取）

---

> 参考来源：[官方文档](https://docs.claude.com/en/docs/claude-code/slash-commands)