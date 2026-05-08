// localStorage工具函数

const STORAGE_KEY = 'park_management_data';

// 获取所有数据
export const getData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : { buildings: [] };
};

// 保存所有数据
export const saveData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

// 获取所有楼宇
export const getBuildings = () => {
  return getData().buildings || [];
};

// 获取单个楼宇
export const getBuilding = (buildingId) => {
  const buildings = getBuildings();
  return buildings.find(b => b.id === buildingId);
};

// 保存楼宇
export const saveBuilding = (building) => {
  const data = getData();
  const index = data.buildings.findIndex(b => b.id === building.id);
  if (index >= 0) {
    data.buildings[index] = building;
  } else {
    data.buildings.push(building);
  }
  saveData(data);
};

// 删除楼宇
export const deleteBuilding = (buildingId) => {
  const data = getData();
  data.buildings = data.buildings.filter(b => b.id !== buildingId);
  saveData(data);
};

// 获取楼宇的楼层
export const getFloors = (buildingId) => {
  const building = getBuilding(buildingId);
  return building?.floors || [];
};

// 保存楼层
export const saveFloor = (buildingId, floor) => {
  const building = getBuilding(buildingId);
  if (!building) return;
  
  const index = building.floors.findIndex(f => f.id === floor.id);
  if (index >= 0) {
    building.floors[index] = floor;
  } else {
    building.floors.push(floor);
  }
  saveBuilding(building);
};

// 删除楼层
export const deleteFloor = (buildingId, floorId) => {
  const building = getBuilding(buildingId);
  if (!building) return;
  
  building.floors = building.floors.filter(f => f.id !== floorId);
  saveBuilding(building);
};

// 获取楼层的房间
export const getRooms = (buildingId, floorId) => {
  const floor = getFloors(buildingId).find(f => f.id === floorId);
  return floor?.rooms || [];
};

// 保存房间
export const saveRoom = (buildingId, floorId, room) => {
  const floor = getFloors(buildingId).find(f => f.id === floorId);
  if (!floor) return;
  
  const index = floor.rooms.findIndex(r => r.id === room.id);
  if (index >= 0) {
    floor.rooms[index] = room;
  } else {
    floor.rooms.push(room);
  }
  
  const building = getBuilding(buildingId);
  const floorIndex = building.floors.findIndex(f => f.id === floorId);
  if (floorIndex >= 0) {
    building.floors[floorIndex] = floor;
  }
  saveBuilding(building);
};

// 删除房间
export const deleteRoom = (buildingId, floorId, roomId) => {
  const floor = getFloors(buildingId).find(f => f.id === floorId);
  if (!floor) return;
  
  floor.rooms = floor.rooms.filter(r => r.id !== roomId);
  
  const building = getBuilding(buildingId);
  const floorIndex = building.floors.findIndex(f => f.id === floorId);
  if (floorIndex >= 0) {
    building.floors[floorIndex] = floor;
  }
  saveBuilding(building);
};
