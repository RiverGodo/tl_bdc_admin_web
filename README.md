# 背单词后台管理系统

背单词后台管理系统，用于管理背单词相关的业务功能。

## 项目简介

这是一个基于 Vue.js 开发的后台管理系统，主要用于管理背单词平台的各种业务功能，包括用户管理、词库管理、每日英语、订单管理、教师管理等模块。

## 技术栈

- **框架**: Vue 2.5.2
- **UI组件库**: iView 2.14.3
- **路由**: Vue Router 2.8.1
- **状态管理**: Vuex 2.5.0
- **HTTP客户端**: Axios 0.15.3
- **构建工具**: Webpack 2.7.0
- **样式预处理**: Less
- **图表库**: ECharts 4.2.1, BizCharts 3.5.4
- **其他工具**:
  - moment.js (时间处理)
  - js-cookie (Cookie管理)
  - vue-quill-editor (富文本编辑器)
  - xlsx (Excel处理)

## 功能模块

- **用户管理**: 前端用户、工具用户、兑换用户管理
- **词库管理**: 词库列表、单词管理、章节管理
- **每日英语**: 文章管理、分类管理、题目管理、考试管理、评论管理
- **订单管理**: 订单列表、订单详情
- **教师管理**: 教师列表、教师审核、班级管理
- **报名管理**: 产品管理、订单管理、销售管理、Banner管理
- **增值管理**: 书籍管理、增值服务、验证码管理
- **评估管理**: 评估列表、报告管理
- **模块管理**: 系统模块配置
- **设置**: 验证码管理、使用记录

## 环境要求

- Node.js >= 8.0.0
- npm >= 5.0.0 或 pnpm

## 安装步骤

### 1. 克隆项目

```bash
git clone [项目地址]
cd tl_bdc_admin_web
```

### 2. 安装依赖

使用 npm:
```bash
npm install
```

或使用 pnpm:
```bash
pnpm install
```

### 3. 初始化项目

```bash
npm run init
```

## 开发指南

### 启动开发服务器

```bash
npm run dev
```

开发服务器将在 `http://localhost:7530` 启动，支持热更新。

### 测试环境

```bash
npm run test
```

### 代码检查

```bash
npm run lint
```

## 构建部署

### 生产环境构建

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 测试环境构建

```bash
npm run build-test
```

## 项目结构

```
tl_bdc_admin_web/
├── build/              # Webpack 构建配置
│   ├── config.js       # 配置文件
│   ├── webpack.base.config.js
│   ├── webpack.dev.config.js
│   └── webpack.prod.config.js
├── src/                # 源代码目录
│   ├── api/            # API 接口定义
│   ├── components/     # 公共组件
│   ├── libs/           # 工具库
│   ├── router/         # 路由配置
│   ├── store/          # Vuex 状态管理
│   ├── styles/         # 全局样式
│   ├── views/          # 页面组件
│   ├── app.vue         # 根组件
│   └── main.js         # 入口文件
├── index.html          # HTML 模板
├── package.json        # 项目配置
└── README.md          # 项目说明
```

## 环境配置

项目支持多环境配置：

- **开发环境**: `NODE_ENV=development`
- **测试环境**: `NODE_ENV=test`
- **生产环境**: `NODE_ENV=production`

API 地址配置在 `src/api/config.js` 中，会根据环境变量自动切换。

## 注意事项

1. 项目使用 Cookie 进行身份认证，token 存储在 Cookie 中
2. 请求超时时间设置为 5 秒
3. 支持请求去重，避免重复请求
4. 网络断开时会提示用户

## 开发规范

- 使用 ESLint 进行代码检查
- 遵循 Vue 官方风格指南
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)
