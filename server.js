const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// 启用CORS，允许前端访问
app.use(cors());
app.use(express.json());

// 示例数据
const sampleData = {
    message: '欢迎使用数据服务！',
    timestamp: new Date().toLocaleString('zh-CN'),
    items: [
        { id: 1, name: '项目一', status: '进行中' },
        { id: 2, name: '项目二', status: '已完成' },
        { id: 3, name: '项目三', status: '待开始' }
    ],
    statistics: {
        total: 3,
        completed: 1,
        inProgress: 1,
        pending: 1
    }
};

// 获取数据的API端点
app.get('/api/data', (req, res) => {
    // 更新时间戳
    sampleData.timestamp = new Date().toLocaleString('zh-CN');
    res.json(sampleData);
});

// 健康检查端点
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: '服务器运行正常' });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`API端点: http://localhost:${PORT}/api/data`);
});
