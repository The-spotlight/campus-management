import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBuildings, deleteBuilding, saveBuilding } from '../utils/storage';
import ConfirmDialog from '../components/ConfirmDialog';
import Button from '../components/Button';
import { toast } from '../components/Toast';

const BuildingList = () => {
  const [buildings, setBuildings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [editingBuilding, setEditingBuilding] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const navigate = useNavigate();

  useEffect(() => {
    loadBuildings();
  }, []);

  const loadBuildings = () => {
    const data = getBuildings();
    setBuildings(data);
  };

  const handleCreate = () => {
    setEditingBuilding(null);
    setFormData({ name: '' });
    setShowModal(true);
  };

  const handleEdit = (building) => {
    setEditingBuilding(building);
    setFormData({ name: building.name });
    setShowModal(true);
  };

  const handleDelete = (buildingId) => {
    setDeleteTargetId(buildingId);
    setShowConfirmDialog(true);
  };

  const confirmDelete = () => {
    if (deleteTargetId) {
      deleteBuilding(deleteTargetId);
      loadBuildings();
      toast.success('楼宇删除成功');
    }
    setShowConfirmDialog(false);
    setDeleteTargetId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('请输入楼宇名称');
      return;
    }

    const buildingData = editingBuilding
      ? { ...editingBuilding, name: formData.name }
      : {
          id: Date.now().toString(),
          name: formData.name,
          createdAt: new Date().toISOString(),
          floors: []
        };

    saveBuilding(buildingData);
    loadBuildings();
    setShowModal(false);
    setFormData({ name: '' });
    setEditingBuilding(null);
    toast.success(editingBuilding ? '楼宇更新成功' : '楼宇创建成功');
  };

  const handleViewFloors = (buildingId) => {
    navigate(`/building/${buildingId}/floors`);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">楼宇管理</h2>
        <Button onClick={handleCreate} variant="primary" size="lg" className="shadow-md hover:shadow-lg">
          新建楼宇
        </Button>
      </div>

      {buildings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <p className="text-gray-500 text-lg">暂无楼宇数据，请创建第一个楼宇</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buildings.map((building) => (
            <div
              key={building.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{building.name}</h3>
              <p className="text-sm text-gray-500 mb-4">
                楼层数: {building.floors?.length || 0}
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleViewFloors(building.id)}
                  variant="info"
                  size="sm"
                  className="flex-1"
                >
                  查看楼层
                </Button>
                <Button
                  onClick={() => handleEdit(building)}
                  variant="warning"
                  size="sm"
                >
                  编辑
                </Button>
                <Button
                  onClick={() => handleDelete(building.id)}
                  variant="danger"
                  size="sm"
                >
                  删除
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 模态框 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingBuilding ? '编辑楼宇' : '新建楼宇'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  楼宇名称
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入楼宇名称"
                  autoFocus
                />
              </div>
              <div className="flex gap-3 justify-end">
                <Button
                  onClick={() => {
                    setShowModal(false);
                    setFormData({ name: '' });
                    setEditingBuilding(null);
                  }}
                  variant="secondary"
                >
                  取消
                </Button>
                <Button type="submit" variant="primary">
                  保存
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={showConfirmDialog}
        title="确认删除"
        message="确定要删除这个楼宇吗？这将删除该楼宇下的所有楼层和房间数据。"
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowConfirmDialog(false);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
};

export default BuildingList;
