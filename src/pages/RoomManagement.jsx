import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBuilding, getRooms, saveRoom, deleteRoom } from '../utils/storage';
import ConfirmDialog from '../components/ConfirmDialog';
import Button from '../components/Button';
import { toast } from '../components/Toast';

const RoomManagement = () => {
  const { buildingId, floorId } = useParams();
  const navigate = useNavigate();
  const [building, setBuilding] = useState(null);
  const [floor, setFloor] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formData, setFormData] = useState({ roomNumber: '', roomPlan: '' });

  useEffect(() => {
    loadData();
  }, [buildingId, floorId]);

  const loadData = () => {
    const buildingData = getBuilding(buildingId);
    if (!buildingData) {
      navigate('/');
      return;
    }
    setBuilding(buildingData);
    
    const floorData = buildingData.floors?.find(f => f.id === floorId);
    if (!floorData) {
      navigate(`/building/${buildingId}/floors`);
      return;
    }
    setFloor(floorData);
    setRooms(floorData.rooms || []);
  };

  const handleCreate = () => {
    setEditingRoom(null);
    setFormData({ roomNumber: '', roomPlan: '' });
    setShowModal(true);
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setFormData({
      roomNumber: room.roomNumber,
      roomPlan: room.roomPlan || ''
    });
    setShowModal(true);
  };

  const handleDelete = (roomId) => {
    setDeleteTargetId(roomId);
    setShowConfirmDialog(true);
  };

  const confirmDelete = () => {
    if (deleteTargetId) {
      deleteRoom(buildingId, floorId, deleteTargetId);
      loadData();
      toast.success('房间删除成功');
    }
    setShowConfirmDialog(false);
    setDeleteTargetId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.roomNumber.trim()) {
      toast.error('请输入门牌号');
      return;
    }

    const roomData = editingRoom
      ? { ...editingRoom, roomNumber: formData.roomNumber, roomPlan: formData.roomPlan }
      : {
          id: `${floorId}-${Date.now()}`,
          roomNumber: formData.roomNumber,
          roomPlan: formData.roomPlan || ''
        };

    saveRoom(buildingId, floorId, roomData);
    loadData();
    setShowModal(false);
    setFormData({ roomNumber: '', roomPlan: '' });
    setEditingRoom(null);
    toast.success(editingRoom ? '房间更新成功' : '房间创建成功');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, roomPlan: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <Button
          onClick={() => navigate(`/building/${buildingId}/floors`)}
          variant="link"
          className="mb-4"
        >
          ← 返回楼层列表
        </Button>
      </div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          {building?.name} - {floor?.floorNumber}层 - 房间管理
        </h2>
        <Button onClick={handleCreate} variant="primary" size="lg" className="shadow-md hover:shadow-lg">
          新建房间
        </Button>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <p className="text-gray-500 text-lg">暂无房间数据，请创建第一个房间</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {room.roomNumber}
              </h3>
              {room.roomPlan && (
                <div className="mb-4">
                  <img
                    src={room.roomPlan}
                    alt={`${room.roomNumber}户型图`}
                    className="w-full h-32 object-contain bg-gray-100 rounded"
                  />
                </div>
              )}
              <div className="flex gap-2">
                <Button
                  onClick={() => handleEdit(room)}
                  variant="warning"
                  size="sm"
                  className="flex-1"
                >
                  编辑
                </Button>
                <Button
                  onClick={() => handleDelete(room.id)}
                  variant="danger"
                  size="sm"
                  className="flex-1"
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
              {editingRoom ? '编辑房间' : '新建房间'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  门牌号
                </label>
                <input
                  type="text"
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入门牌号"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  户型图
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {formData.roomPlan && (
                  <div className="mt-2">
                    <img
                      src={formData.roomPlan}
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
                    setFormData({ roomNumber: '', roomPlan: '' });
                    setEditingRoom(null);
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
        message="确定要删除这个房间吗？"
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowConfirmDialog(false);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
};

export default RoomManagement;
