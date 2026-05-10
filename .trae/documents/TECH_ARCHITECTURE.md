# PRTS 终端网站 - 技术架构文档

## 1. 技术架构

### 1.1 整体架构图

```mermaid
graph TD
    A[用户浏览器] --> B[Next.js 应用]
    B --> C[静态资源]
    B --> D[组件库]
    B --> E[页面路由]
    C --> F[图片资源]
    C --> G[字体文件]
    D --> H[Terminal 组件]
    D --> I[Operator 组件]
    D --> J[Combat 组件]
    D --> K[Settings 组件]
    E --> L[/ 主页面]
    E --> M[/operators 干员档案]
    E --> N[/combat 作战终端]
    E --> O[/settings 设置中心]
```

### 1.2 技术栈

| 技术 | 版本 | 用途 |
|-----|------|------|
| Next.js | 14.x | React框架，App Router |
| TypeScript | 5.x | 类型安全 |
| Tailwind CSS | 3.x | 样式方案 |
| Framer Motion | 11.x | 动画效果 |
| Lucide React | 最新 | 图标库 |

## 2. 项目结构

```
prts-terminal/
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 主页面
│   ├── globals.css         # 全局样式
│   ├── operators/
│   │   └── page.tsx        # 干员档案页
│   ├── combat/
│   │   └── page.tsx        # 作战终端页
│   └── settings/
│       └── page.tsx        # 设置中心页
├── components/
│   ├── Terminal/
│   │   ├── StatusBar.tsx   # 状态栏组件
│   │   ├── Header.tsx      # 顶部标题栏
│   │   ├── MenuGrid.tsx    # 菜单网格
│   │   └── TaskOverview.tsx # 任务概览
│   ├── Navigation/
│   │   └── BottomNav.tsx   # 底部导航
│   ├── Operators/
│   │   ├── OperatorCard.tsx # 干员卡片
│   │   └── OperatorList.tsx # 干员列表
│   ├── Combat/
│   │   ├── ChapterList.tsx  # 章节列表
│   │   └── MissionCard.tsx  # 任务卡片
│   └── Settings/
│       ├── ThemeSelector.tsx # 主题选择器
│       └── SettingItem.tsx   # 设置项
├── lib/
│   ├── data/
│   │   ├── operators.ts     # 干员数据
│   │   ├── chapters.ts      # 章节数据
│   │   └── themes.ts        # 主题配置
│   └── hooks/
│       └── useTheme.ts      # 主题hook
├── public/
│   ├── images/              # 图片资源
│   └── fonts/               # 字体文件（如需要）
├── tailwind.config.ts       # Tailwind配置
├── next.config.js          # Next.js配置
├── package.json             # 项目依赖
└── vercel.json              # Vercel配置
```

## 3. 路由定义

| 路由 | 页面名称 | 功能描述 |
|-----|---------|---------|
| `/` | 主页面 | PRTS终端主界面，展示状态栏、菜单、任务 |
| `/operators` | 干员档案 | 展示干员列表和详情 |
| `/combat` | 作战终端 | 展示任务关卡和章节 |
| `/settings` | 设置中心 | 主题切换和系统设置 |

## 4. 数据模型

### 4.1 干员数据

```typescript
interface Operator {
  id: string;
  name: string;
  class: 'Guard' | 'Medic' | 'Support' | 'Sniper' | 'Caster' | 'Tank' | 'Specialist';
  faction: string;
  rarity: 1 | 2 | 3 | 4 | 5 | 6;
  portrait: string;
  description: string;
}
```

### 4.2 章节数据

```typescript
interface Chapter {
  id: string;
  name: string;
  stages: Stage[];
  isUnlocked: boolean;
  progress: number;
}

interface Stage {
  id: string;
  name: string;
  code: string;
  isCleared: boolean;
  stars: 0 | 1 | 2 | 3;
}
```

### 4.3 主题配置

```typescript
interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
  };
  assistant: string;
  scene: string;
}
```

## 5. 组件设计

### 5.1 核心组件

#### StatusBar（状态栏）
- 显示时间、电量、信号强度
- 模拟iOS/Android状态栏样式
- 支持深色/浅色模式切换

#### MenuGrid（菜单网格）
- 六大核心功能入口
- 图标 + 文字标识
- 点击时有缩放和光效反馈

#### BottomNav（底部导航）
- 五大导航项：首页、终端、基建、仓库、商店
- 当前页面高亮显示
- 支持页面切换动画

#### OperatorCard（干员卡片）
- 展示干员头像、名称、职业标签
- 星级显示
- 点击查看详情

#### ThemeSelector（主题选择器）
- 网格展示所有可用主题
- 当前主题高亮
- 实时预览效果

### 5.2 动画设计

| 动画类型 | 触发时机 | 效果描述 |
|---------|---------|---------|
| 页面入场 | 进入新页面 | 从右滑入，opacity 0→1，duration 300ms |
| 元素出现 | 页面加载 | 依次出现，stagger 50ms |
| 按钮点击 | 点击菜单项 | scale 0.95，duration 100ms |
| 页面切换 | 导航切换 | 滑入滑出，duration 250ms |
| 状态变化 | 主题切换 | 平滑过渡，duration 400ms |

## 6. 部署配置

### 6.1 Vercel配置

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

### 6.2 环境变量

| 变量名 | 描述 | 示例值 |
|-------|------|-------|
| NEXT_PUBLIC_SITE_URL | 网站URL | https://prts.vercel.app |

### 6.3 部署检查清单

- [ ] Git仓库初始化
- [ ] Vercel项目创建
- [ ] 环境变量配置
- [ ] 构建测试通过
- [ ] 性能优化完成
- [ ] SEO元数据配置

## 7. 性能优化

### 7.1 图片优化
- 使用Next.js Image组件
- 图片格式：WebP优先
- 响应式图片srcset

### 7.2 字体优化
- 使用next/font加载Google Fonts
- font-display: swap
- 预加载关键字体

### 7.3 代码优化
- 组件懒加载
- 路由级代码分割
- Tree shaking优化

### 7.4 动画性能
- 使用transform和opacity
- GPU加速：will-change属性
- 避免layout thrashing
