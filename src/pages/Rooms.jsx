import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRooms } from '../context/RoomContext';
import RoomCard from '../components/RoomCard';
import Toast from '../components/Toast';
import { useNavigate } from 'react-router-dom';
import { validateRoomNumber, validatePrice } from '../utils/validation';

const Rooms = () => {
  const { isStaff } = useAuth();
  const { rooms, addRoom, updateRoomStatus } = useRooms();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [newRoom, setNewRoom] = useState({
    roomNumber: '',
    type: 'Single',
    price: ''
  });
  const [roomErrors, setRoomErrors] = useState({});
  const [roomTouched, setRoomTouched] = useState({});

  // Filter rooms
  const filteredRooms = rooms.filter(room => {
    // Search query filter (room number or type in English or Arabic)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesRoomNumber = room.roomNumber.toLowerCase().includes(query);
      const matchesTypeEnglish = room.type.toLowerCase().includes(query);
      
      // Arabic translations for room types
      const arabicTypes = {
        'single': 'فردي',
        'double': 'مزدوج',
        'suite': 'جناح'
      };
      
      const matchesTypeArabic = Object.entries(arabicTypes).some(([english, arabic]) => {
        return (room.type.toLowerCase() === english && arabic.includes(query)) ||
               (arabic.includes(query) && room.type.toLowerCase() === english);
      });
      
      if (!matchesRoomNumber && !matchesTypeEnglish && !matchesTypeArabic) return false;
    }
    
    // Type filter
    if (searchType && room.type !== searchType) return false;
    
    // Price range filter
    if (priceRange) {
      if (priceRange === '0-100' && room.price > 100) return false;
      if (priceRange === '100-200' && (room.price < 100 || room.price > 200)) return false;
      if (priceRange === '200-300' && (room.price < 200 || room.price > 300)) return false;
      if (priceRange === '300+' && room.price < 300) return false;
    }
    
    // Available only filter
    if (showAvailableOnly && room.status !== 'Available') return false;
    
    return true;
  });

  const handleAddRoom = (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setRoomTouched({ roomNumber: true, price: true });
    
    // Validate room number
    const roomNumberValidation = validateRoomNumber(newRoom.roomNumber, rooms);
    if (!roomNumberValidation.isValid) {
      setRoomErrors(prev => ({ ...prev, roomNumber: roomNumberValidation.message }));
      setToast({ message: 'Please fix all errors', type: 'error' });
      return;
    }
    
    // Validate price
    const priceValidation = validatePrice(newRoom.price);
    if (!priceValidation.isValid) {
      setRoomErrors(prev => ({ ...prev, price: priceValidation.message }));
      setToast({ message: 'Please fix all errors', type: 'error' });
      return;
    }

    const result = addRoom({
      roomNumber: newRoom.roomNumber,
      type: newRoom.type,
      price: Number(newRoom.price)
    });

    if (result.success) {
      setToast({ message: 'Room added successfully!', type: 'success' });
      setShowAddModal(false);
      setNewRoom({ roomNumber: '', type: 'Single', price: '' });
      setRoomErrors({});
      setRoomTouched({});
    }
  };

  const handleRoomFieldChange = (e) => {
    const { name, value } = e.target;
    setNewRoom(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    if (roomTouched[name]) {
      validateRoomField(name, value);
    }
  };

  const handleRoomFieldBlur = (e) => {
    const { name, value } = e.target;
    setRoomTouched(prev => ({ ...prev, [name]: true }));
    validateRoomField(name, value);
  };

  const validateRoomField = (name, value) => {
    let error = '';
    
    if (name === 'roomNumber') {
      const validation = validateRoomNumber(value, rooms);
      if (!validation.isValid) {
        error = validation.message;
      }
    } else if (name === 'price') {
      const validation = validatePrice(value);
      if (!validation.isValid) {
        error = validation.message;
      }
    }
    
    setRoomErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleUpdateStatus = (roomId, status) => {
    updateRoomStatus(roomId, status);
    setToast({ message: 'Room status updated!', type: 'success' });
  };

  const handleBookRoom = (room) => {
    navigate('/bookings', { state: { selectedRoom: room } });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {isStaff ? 'Manage Rooms' : 'Browse Rooms'}
          </h1>
          {isStaff && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add Room
            </button>
          )}
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by room number or type (e.g., 101, Single, فردي, جناح)..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">🎯 Advanced Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Type
              </label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Types</option>
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Suite">Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Range
              </label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Prices</option>
                <option value="0-100">$0 - $100</option>
                <option value="100-200">$100 - $200</option>
                <option value="200-300">$200 - $300</option>
                <option value="300+">$300+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Availability
              </label>
              <select
                value={showAvailableOnly ? 'available' : 'all'}
                onChange={(e) => setShowAvailableOnly(e.target.value === 'available')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Rooms</option>
                <option value="available">Available Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No rooms found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map(room => (
              <RoomCard
                key={room.id}
                room={room}
                onBook={handleBookRoom}
                onUpdateStatus={handleUpdateStatus}
              />
            ))}
          </div>
        )}

        {/* Add Room Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Room</h2>
              <form onSubmit={handleAddRoom} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="roomNumber"
                    value={newRoom.roomNumber}
                    onChange={handleRoomFieldChange}
                    onBlur={handleRoomFieldBlur}
                    placeholder="101"
                    className={`w-full px-3 py-2 border ${
                      roomTouched.roomNumber && roomErrors.roomNumber ? 'border-red-500' : 'border-gray-300'
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  {roomTouched.roomNumber && roomErrors.roomNumber && (
                    <p className="mt-1 text-xs text-red-600">{roomErrors.roomNumber}</p>
                  )}
                  {!roomErrors.roomNumber && roomTouched.roomNumber && newRoom.roomNumber && (
                    <p className="mt-1 text-xs text-green-600">✓ Valid room number</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">Must be numeric and unique</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Room Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type"
                    value={newRoom.type}
                    onChange={handleRoomFieldChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Suite">Suite</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price per Night <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-500">$</span>
                    <input
                      type="number"
                      name="price"
                      value={newRoom.price}
                      onChange={handleRoomFieldChange}
                      onBlur={handleRoomFieldBlur}
                      placeholder="100"
                      className={`w-full pl-8 pr-3 py-2 border ${
                        roomTouched.price && roomErrors.price ? 'border-red-500' : 'border-gray-300'
                      } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  </div>
                  {roomTouched.price && roomErrors.price && (
                    <p className="mt-1 text-xs text-red-600">{roomErrors.price}</p>
                  )}
                  {!roomErrors.price && roomTouched.price && newRoom.price && (
                    <p className="mt-1 text-xs text-green-600">✓ Valid price</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">Must be greater than 0</p>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Add Room
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rooms;
