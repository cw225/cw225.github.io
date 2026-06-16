# Cyber Portal 部署指南

## 遇到的问题及解决方案

### 问题一：图片在 GitHub Pages 无法加载

**问题原因**

GitHub Pages 项目站点的 URL 路径结构为 `https://username.github.io/repo-name/`。当代码中使用绝对路径引用图片（如 `/images/avatar.png`）时，浏览器实际请求的地址是 `https://username.github.io/images/avatar.png`，而真实图片位置是 `https://username.github.io/repo-name/images/avatar.png`，导致 404 错误。

**解决方案**

1. **修改 vite.config.ts** - 添加 base 配置和 __BASE_PATH__ 全局变量

```typescript
export default defineConfig({
  base: '/cyber-portal/',
  define: {
    __BASE_PATH__: JSON.stringify('/cyber-portal/')
  },
  plugins: [react()]
})
```

2. **修改 src/vite-env.d.ts** - 添加 TypeScript 类型声明

```typescript
/// <reference types="vite/client" />

declare const __BASE_PATH__: string;
```

3. **在组件中添加 getImagePath 函数** - 动态处理图片路径

```typescript
function getImagePath(path: string): string {
  if (path.startsWith('http')) return path;
  return __BASE_PATH__ + path.replace(/^\.\//, '');
}

// 使用方式
<img src={getImagePath(work.thumbnail)} alt={work.title} />
```

4. **修改 portfolio.json** - 将图片路径改为相对路径

```json
{
  "thumbnail": "./images/project1.png"
}
```

### 问题二：Behance 图标不存在

**问题原因**

lucide-react 图标库中没有 Behance 图标。

**解决方案**

使用 CircleDot 或 Figma 图标替代。

### 问题三：GitHub Actions 构建失败

**问题原因**

项目中使用了 Trae IDE 专用的 `vite-plugin-trae-solo-badge` 插件，该插件在 GitHub Actions 环境中不存在。

**解决方案**

在 `.github/workflows/deploy.yml` 的 build job 中添加安装插件的步骤，或移除对该插件的依赖。

---

## 部署检查清单

### 1. 仓库配置

- [ ] GitHub 仓库名称已确定（如 `cyber-portal`）
- [ ] 仓库设置中已启用 GitHub Pages（Source: GitHub Actions）

### 2. 本地代码配置

- [ ] `vite.config.ts` 中的 base 与仓库名称一致
- [ ] `vite.config.ts` 中定义了 `__BASE_PATH__` 全局变量
- [ ] 所有图片引用使用 `getImagePath` 函数处理
- [ ] 图片路径使用相对路径（如 `./images/xxx.png`）

### 3. GitHub Actions 配置

- [ ] `.github/workflows/deploy.yml` 文件存在
- [ ] workflow 包含 build 和 deploy 两个 job
- [ ] deploy job 触发条件正确（push 到 main 分支）

### 4. 验证部署

- [ ] GitHub Actions 构建成功（绿色勾选）
- [ ] 网站可访问（https://username.github.io/repo-name/）
- [ ] 所有图片正常显示
- [ ] 页面样式和动画正常

---

## 常用命令

```bash
# 安装依赖
npm install

# 本地开发
npm run dev

# 构建生产版本
npm run build

# 提交代码
git add .
git commit -m "提交信息"
git push origin main
```

---

## 部署架构

```
本地代码 → Git Push → GitHub 仓库 → GitHub Actions → GitHub Pages
                ↓                              ↓
          main 分支                      /cyber-portal/
                                           ↓
                                    构建产物（dist/）
                                           ↓
                                    静态网站文件
```

---

## 相关文件路径

| 文件 | 作用 |
|------|------|
| `vite.config.ts` | Vite 构建配置，包含 base 和全局变量 |
| `src/vite-env.d.ts` | TypeScript 类型声明 |
| `src/components/home/FeaturedWork.tsx` | 首页作品展示组件 |
| `src/components/portfolio/WorkCard.tsx` | 作品卡片组件 |
| `src/data/portfolio.json` | 作品数据 |
| `.github/workflows/deploy.yml` | GitHub Actions 部署脚本 |

---

## 故障排除

### 图片仍无法显示

1. 检查浏览器控制台是否有 404 错误
2. 确认图片文件是否已上传到 `public/images/` 目录
3. 确认 `portfolio.json` 中的图片路径与实际文件名一致
4. 清除浏览器缓存后刷新页面

### GitHub Actions 构建失败

1. 查看 Actions 日志定位错误原因
2. 确认所有依赖都已在 `package.json` 中声明
3. 检查 Node 版本是否兼容（推荐 Node 18+）

### 部署后页面空白

1. 检查浏览器控制台是否有 JavaScript 错误
2. 确认 `vite.config.ts` 中的 base 配置正确
3. 确认 GitHub Pages Source 设置为 GitHub Actions
