import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBuilding, getFloors, saveFloor, deleteFloor } from '../utils/storage';
import ConfirmDialog from '../components/ConfirmDialog';
import Button from '../components/Button';
import { toast } from '../components/Toast';

const FloorManagement = () => {
  const { buildingId } = useParams();
  const navigate = useNavigate();
  const [building, setBuilding] = useState(null);
  const [floors, setFloors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [editingFloor, setEditingFloor] = useState(null);
  const [formData, setFormData] = useState({ floorNumber: '', floorPlan: '' });

  useEffect(() => {
    loadData();
  }, [buildingId]);

  const loadData = () => {
    const buildingData = getBuilding(buildingId);
    if (!buildingData) {
      navigate('/');
      return;
    }
    setBuilding(buildingData);
    setFloors(buildingData.floors || []);
  };

  const handleCreate = () => {
    setEditingFloor(null);
    setFormData({ floorNumber: '', floorPlan: '' });
    setShowModal(true);
  };

  const handleEdit = (floor) => {
    setEditingFloor(floor);
    setFormData({
      floorNumber: floor.floorNumber.toString(),
      floorPlan: floor.floorPlan || ''
    });
    setShowModal(true);
  };

  const handleDelete = (floorId) => {
    setDeleteTargetId(floorId);
    setShowConfirmDialog(true);
  };

  const confirmDelete = () => {
    if (deleteTargetId) {
      deleteFloor(buildingId, deleteTargetId);
      loadData();
      toast.success('楼层删除成功');
    }
    setShowConfirmDialog(false);
    setDeleteTargetId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const floorNumber = parseInt(formData.floorNumber);
    if (!floorNumber || floorNumber < 1) {
      toast.error('请输入有效的楼层号');
      return;
    }

    const floorData = editingFloor
      ? { ...editingFloor, floorNumber, floorPlan: formData.floorPlan }
      : {
          id: `${buildingId}-${Date.now()}`,
          floorNumber,
          floorPlan: formData.floorPlan || '',
          rooms: []
        };

    saveFloor(buildingId, floorData);
    loadData();
    setShowModal(false);
    setFormData({ floorNumber: '', floorPlan: '' });
    setEditingFloor(null);
    toast.success(editingFloor ? '楼层更新成功' : '楼层创建成功');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, floorPlan: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleViewRooms = (floorId) => {
    navigate(`/building/${buildingId}/floor/${floorId}/rooms`);
  };

  return (
    <div>
      <div className="mb-4">
        <Button
          onClick={() => navigate('/')}
          variant="link"
          className="mb-4"
        >
          ← 返回楼宇列表
        </Button>
      </div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          {building?.name} - 楼层管理
        </h2>
        <Button onClick={handleCreate} variant="primary" size="lg" className="shadow-md hover:shadow-lg">
          新建楼层
        </Button>
      </div>

      {floors.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <p className="text-gray-500 text-lg">暂无楼层数据，请创建第一个楼层</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {floors.map((floor) => (
            <div
              key={floor.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {floor.floorNumber}层
              </h3>
              {floor.floorPlan && (
                <div className="mb-4">
                  <img
                    src={floor.floorPlan}
                    alt={`${floor.floorNumber}层平面图`}
                    className="w-full h-32 object-contain bg-gray-100 rounded"
                  />
                </div>
              )}
              <p className="text-sm text-gray-500 mb-4">
                房间数: {floor.rooms?.length || 0}
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleViewRooms(floor.id)}
                  variant="info"
                  size="sm"
                  className="flex-1"
                >
                  查看房间
                </Button>
                <Button
                  onClick={() => handleEdit(floor)}
                  variant="warning"
                  size="sm"
                >
                  编辑
                </Button>
                <Button
                  onClick={() => handleDelete(floor.id)}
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
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {editingFloor ? '编辑楼层' : '新建楼层'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  楼层号
                </label>
                <input
                  type="number"
                  value={formData.floorNumber}
                  onChange={(e) => setFormData({ ...formData, floorNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入楼层号"
                  min="1"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  楼层平面图
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {formData.floorPlan && (
                  <div className="mt-2">
                    <img
                      src={formData.floorPlan}
                      alt="预览"
                      className="w-full h-48 object-contain bg-gray-100 rounded"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-3 justify-end">
                <Button
                  onClick={() => {
                    setShowModal(false);
                    setFormData({ floorNumber: '', floorPlan: '' });
                    setEditingFloor(null);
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
        message="确定要删除这个楼层吗？这将删除该楼层下的所有房间数据。"
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowConfirmDialog(false);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
};

export default FloorManagement;
