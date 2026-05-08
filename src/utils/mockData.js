// 生成模拟数据
import { saveData } from './storage.js';

// 生成一个简单的base64图片占位符（1x1透明PNG）
const generatePlaceholderImage = () => {
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
};

// 初始化模拟数据
export const initMockData = () => {
  const existingData = localStorage.getItem('park_management_data');
  if (existingData) {
    return; // 如果已有数据，不覆盖
  }

  const mockData = {
    buildings: [
      {
        id: '1',
        name: '天鹅座',
        createdAt: new Date().toISOString(),
        floors: [
          {
            id: '1-1',
            floorNumber: 1,
            floorPlan: generatePlaceholderImage(),
            rooms: [
              {
                id: '1-1-1',
                roomNumber: '101',
                roomPlan: generatePlaceholderImage()
              },
              {
                id: '1-1-2',
                roomNumber: '102',
                roomPlan: generatePlaceholderImage()
              },
              {
                id: '1-1-3',
                roomNumber: '103',
                roomPlan: generatePlaceholderImage()
              }
            ]
          },
          {
            id: '1-2',
            floorNumber: 2,
            floorPlan: generatePlaceholderImage(),
            rooms: [
              {
                id: '1-2-1',
                roomNumber: '201',
                roomPlan: generatePlaceholderImage()
              },
              {
                id: '1-2-2',
                roomNumber: '202',
                roomPlan: generatePlaceholderImage()
              }
            ]
          },
          {
            id: '1-3',
            floorNumber: 3,
            floorPlan: generatePlaceholderImage(),
            rooms: [
              {
                id: '1-3-1',
                roomNumber: '301',
                roomPlan: generatePlaceholderImage()
              }
            ]
          }
        ]
      },
      {
        id: '2',
        name: '双子座',
        createdAt: new Date().toISOString(),
        floors: [
          {
            id: '2-1',
            floorNumber: 1,
            floorPlan: generatePlaceholderImage(),
            rooms: [
              {
                id: '2-1-1',
                roomNumber: '101',
                roomPlan: generatePlaceholderImage()
              },
              {
                id: '2-1-2',
                roomNumber: '102',
                roomPlan: generatePlaceholderImage()
              }
            ]
          }
        ]
      },
      {
        id: '3',
        name: '猎户座',
        createdAt: new Date().toISOString(),
        floors: []
      }
    ]
  };

  saveData(mockData);
};
