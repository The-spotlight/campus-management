import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { initMockData } from './utils/mockData';
import BuildingList from './pages/BuildingList';
import FloorManagement from './pages/FloorManagement';
import RoomManagement from './pages/RoomManagement';
import ToastContainer from './components/Toast';
import './App.css';

function App() {
  useEffect(() => {
    // 初始化模拟数据
    initMockData();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-800">园区管理系统</h1>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<BuildingList />} />
            <Route path="/building/:buildingId/floors" element={<FloorManagement />} />
            <Route path="/building/:buildingId/floor/:floorId/rooms" element={<RoomManagement />} />
          </Routes>
        </main>
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
