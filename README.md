# 习惯小树 - Habit Tree

> 让每一个好习惯，都长成一棵树。

一款基于 React 的习惯养成 Web App，通过小树成长可视化你的每一次坚持。内置 AI 智能助手，提供习惯推荐、目标拆解、智能鼓励、习惯诊断、防放弃提醒和每周复盘等功能。

## 核心功能

- **习惯管理** - 创建、删除习惯，支持自定义名称、描述和每日目标
- **每日打卡** - 一键打卡，记录每天的坚持
- **小树成长** - 5 个阶段可视化成长（种子 -> 发芽 -> 幼苗 -> 小树 -> 大树），累计打卡越多，树越高大
- **数据统计** - 累计打卡、连续天数、完成率一目了然
- **本地存储** - 所有数据使用 localStorage，无需登录、无需后端
- **默认示例** - 首次打开自带 3 个示例习惯，可直接体验

## AI 功能亮点

| 功能 | 说明 |
|------|------|
| AI 习惯推荐 | 按目标类型（健康/学习/运动/生活/心理）推荐合适习惯 |
| AI 目标拆解 | 输入大目标，AI 拆解为 3 个可执行的小习惯 |
| AI 智能鼓励 | 根据打卡数据生成个性化鼓励文案 |
| AI 习惯诊断 | 分析习惯状态，给出高光点和改进建议 |
| AI 防放弃提醒 | 连续未打卡时自动推送温情提醒 |
| AI 每周复盘 | 汇总本周打卡数据，分析最佳/待提升习惯 |

> 所有 AI 功能均通过前端规则引擎模拟实现，无需 API Key，无需网络请求。

## 技术栈

- **React 19** + **TypeScript**
- **Vite** 构建工具
- **Tailwind CSS v4** 样式方案
- **localStorage** 数据持久化

## 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问
# http://localhost:5173
```

## 打包与预览

```bash
# 打包项目
npm run build

# 预览打包结果（本地模拟生产环境）
npm run preview
```

打包产物生成在 `dist` 目录，可直接部署到任意静态托管服务。

## 在线部署

### 方式一：Vercel（推荐）

最简单的部署方式，适合前端 Demo 展示。

1. 将项目上传到 GitHub 仓库
2. 打开 [Vercel 官网](https://vercel.com)，使用 GitHub 账号登录
3. 点击 **Add New Project**
4. 选择当前项目仓库
5. Framework Preset 选择 **Vite**
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. 点击 **Deploy**
9. 部署完成后复制公开访问链接

### 方式二：Netlify

支持拖拽部署，无需 GitHub 也可使用。

**方法 A - 拖拽部署（最快）：**
1. 本地执行 `npm run build`
2. 打开 [Netlify Drop](https://app.netlify.com/drop)
3. 将 `dist` 文件夹拖拽到页面中
4. 等待部署完成，复制公开链接

**方法 B - GitHub 导入：**
1. 将项目上传到 GitHub 仓库
2. 打开 [Netlify](https://www.netlify.com)，使用 GitHub 登录
3. 点击 **Add new site** -> **Import an existing project**
4. 选择当前仓库
5. Build Command: `npm run build`
6. Publish Directory: `dist`
7. 点击 **Deploy**

### 方式三：GitHub Pages

1. 安装 gh-pages：
   ```bash
   npm install gh-pages --save-dev
   ```

2. 修改 `vite.config.ts`，添加 `base` 配置（将 `habit-tree` 替换为你的仓库名）：
   ```ts
   export default defineConfig({
     base: '/habit-tree/',
     plugins: [react(), tailwindcss()],
   })
   ```

3. 在 `package.json` 的 `scripts` 中添加：
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. 部署：
   ```bash
   npm run build
   npm run deploy
   ```

## 项目结构

```
habit-tree/
├── src/
│   ├── components/          # React 组件
│   │   ├── Header.tsx       # 页面头部
│   │   ├── Dashboard.tsx    # 主页面
│   │   ├── HabitCard.tsx     # 习惯卡片
│   │   ├── HabitDetail.tsx   # 习惯详情页
│   │   ├── CreateHabitModal.tsx  # 创建习惯弹窗
│   │   ├── TreeVisualization.tsx # 小树可视化
│   │   ├── ProgressBar.tsx  # 进度条
│   │   ├── StatCard.tsx     # 统计卡片
│   │   ├── EncouragementToast.tsx # 鼓励提示
│   │   ├── AINudgeBubble.tsx # AI 防放弃提醒
│   │   ├── AIWeeklyReview.tsx # AI 每周复盘
│   │   └── AIHabitDiagnosis.tsx # AI 习惯诊断
│   ├── types/
│   │   └── index.ts         # TypeScript 类型定义
│   ├── utils/
│   │   ├── storage.ts       # localStorage 操作
│   │   ├── treeStages.ts    # 小树成长阶段逻辑
│   │   ├── aiService.ts     # AI 服务（前端模拟）
│   │   ├── encouragement.ts # 鼓励文案
│   │   └── defaultData.ts   # 默认示例数据
│   ├── App.tsx              # 应用入口组件
│   ├── main.tsx             # 渲染入口
│   └── index.css            # 全局样式
├── index.html               # HTML 模板
├── vite.config.ts           # Vite 配置
├── package.json             # 项目配置
└── README.md                # 项目说明
```

## Demo 展示说明

- 无需登录即可访问
- 手机和电脑均可正常使用（响应式布局）
- 页面加载后自带 3 个示例习惯，可直接体验全部功能
- 不依赖后端服务器或数据库
- 刷新页面不会白屏（数据自动从 localStorage 恢复）
- 首页展示 AI 每周复盘、数据统计和习惯卡片

## License

MIT
