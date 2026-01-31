# myweb

一个从本地服务端口读取数据并显示在网页中的应用。

## 功能特性

- 📊 从本地服务器（端口3000）获取数据
- 🔄 支持手动刷新数据
- 📱 响应式设计，适配各种屏幕尺寸
- 🎨 现代化的UI界面

## 使用方法

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3000` 启动。

### 3. 打开网页

在浏览器中打开 `index.html` 文件，或者通过本地服务器访问。

页面会自动从 `http://localhost:3000/api/data` 获取数据并显示。

## API端点

- `GET /api/data` - 获取数据
- `GET /api/health` - 健康检查

## 技术栈

- 前端: HTML, CSS, JavaScript
- 后端: Node.js, Express
