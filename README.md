# 园区管理系统

## 🛠 技术栈
- Frontend: React + Vite + Tailwind CSS
- 数据存储: localStorage

## 📋 功能说明

### 楼宇管理
- ✅ 创建楼宇（例如：天鹅座）
- ✅ 编辑楼宇信息
- ✅ 查看楼宇列表
- ✅ 删除楼宇

### 楼层管理
- ✅ 编辑楼层号
- ✅ 上传/编辑楼层平面图（base64格式）
- ✅ 查看楼层列表
- ✅ 删除楼层

### 房间管理
- ✅ 编辑门牌号
- ✅ 上传/编辑户型图（base64格式）
- ✅ 查看房间列表
- ✅ 删除房间

## 🚀 启动指南 (How to Run)

### 方式一：Docker 启动（推荐，一键启动）

1. 确保 Docker Desktop 已启动

2. 在根目录执行：
```bash
docker compose up --build
```

3. 等待容器启动完成，访问应用：
- Frontend: http://localhost:3000

4. 查看日志：
```bash
docker compose logs -f
```

5. 停止服务：
```bash
docker compose down
```

### 方式二：本地开发

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 访问应用：
- 打开浏览器访问：http://localhost:3000

### 方式三：构建生产版本

1. 构建项目：
```bash
npm run build
```

2. 预览构建结果：
```bash
npm run preview
```

## 📁 项目结构

```
├── src/
│   ├── pages/              # 页面组件
│   │   ├── BuildingList.jsx      # 楼宇列表页
│   │   ├── FloorManagement.jsx   # 楼层管理页
│   │   └── RoomManagement.jsx    # 房间管理页
│   ├── components/         # 可复用组件
│   │   ├── Button.jsx            # 自定义按钮组件
│   │   ├── ConfirmDialog.jsx     # 确认对话框组件
│   │   └── Toast.jsx             # 消息提示组件
│   ├── utils/              # 工具函数
│   │   ├── storage.js            # localStorage操作
│   │   └── mockData.js           # 模拟数据初始化
│   ├── App.jsx             # 主应用组件
│   ├── App.css             # 样式文件
│   ├── main.jsx            # 入口文件
│   └── index.css           # 全局样式
├── index.html              # HTML模板
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
├── tailwind.config.js      # Tailwind配置
├── Dockerfile              # Docker构建文件
├── docker-compose.yml      # Docker编排配置
└── .dockerignore           # Docker忽略文件
```

## 🔗 服务地址 (Services)

- Frontend: http://localhost:3000

## 🎯 使用说明

1. **查看楼宇列表**：首页显示所有楼宇，包括楼宇名称和楼层数
2. **创建楼宇**：点击"新建楼宇"按钮，输入楼宇名称即可创建
3. **管理楼层**：点击楼宇卡片上的"查看楼层"按钮，进入楼层管理页面
4. **管理房间**：在楼层管理页面点击"查看房间"按钮，进入房间管理页面
5. **编辑数据**：点击"编辑"按钮可以修改楼宇/楼层/房间信息
6. **上传图片**：在编辑楼层或房间时，可以上传平面图或户型图（自动转换为base64格式）

## 📊 数据存储

所有数据存储在浏览器的 `localStorage` 中，键名为 `park_management_data`。

数据结构：
```javascript
{
  buildings: [
    {
      id: "1",
      name: "天鹅座",
      createdAt: "2026-02-10T...",
      floors: [
        {
          id: "1-1",
          floorNumber: 1,
          floorPlan: "data:image/png;base64,...",
          rooms: [
            {
              id: "1-1-1",
              roomNumber: "101",
              roomPlan: "data:image/png;base64,..."
            }
          ]
        }
      ]
    }
  ]
}
```

## 🎨 界面特点

- 现代化的渐变背景设计
- 响应式布局，支持PC和移动端
- 卡片式展示，层次清晰
- 支持图片预览和上传
- 流畅的交互动画效果

## 📝 模拟数据

系统首次启动时会自动创建以下模拟数据：
- 天鹅座（3个楼层，共6个房间）
- 双子座（1个楼层，2个房间）
- 猎户座（空楼宇）

## ⚠️ 注意事项

- 数据存储在浏览器本地，清除浏览器数据会导致数据丢失
- 图片以base64格式存储，大量图片可能影响性能
- 建议定期导出数据备份
