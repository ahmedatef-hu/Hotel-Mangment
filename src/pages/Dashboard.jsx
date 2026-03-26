import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRooms } from '../context/RoomContext';
import { useBookings } from '../context/BookingContext';
import { Link, useNavigate } from 'react-router-dom';
import RoomCard from '../components/RoomCard';
import Toast from '../components/Toast';

const Dashboard = () => {
  const { currentUser, isStaff } = useAuth();
  const { rooms, getAvailableRooms, updateRoomStatus } = useRooms();
  const { bookings, getUserBookings } = useBookings();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [toast, setToast] = useState(null);

  const availableRooms = getAvailableRooms();
  const userBookings = isStaff ? bookings : getUserBookings(currentUser.id);
  const activeBookings = userBookings.filter(b => b.status === 'Confirmed');

  // Filter rooms for guests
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

  const handleBookRoom = (room) => {
    navigate('/bookings', { state: { selectedRoom: room } });
  };

  const handleUpdateStatus = (roomId, status) => {
    updateRoomStatus(roomId, status);
    setToast({ message: 'Room status updated!', type: 'success' });
  };

  // Staff Dashboard
  if (isStaff) {
    return (
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          {/* Hero Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  Welcome back, {currentUser.firstName}! 👨‍💼
                </h1>
                <p className="text-indigo-100 text-lg">
                  Staff Dashboard - Manage rooms and bookings
                </p>
              </div>
              <div className="hidden md:block">
                <svg className="w-24 h-24 text-indigo-200 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Rooms</p>
                  <p className="text-3xl font-bold text-gray-900">{rooms.length}</p>
                </div>
                <div className="bg-blue-100 rounded-full p-3">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Available Rooms</p>
                  <p className="text-3xl font-bold text-green-600">{availableRooms.length}</p>
                </div>
                <div className="bg-green-100 rounded-full p-3">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Total Bookings</p>
                  <p className="text-3xl font-bold text-purple-600">{activeBookings.length}</p>
                </div>
                <div className="bg-purple-100 rounded-full p-3">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                to="/rooms"
                className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="bg-blue-100 rounded-full p-3 mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Manage Rooms</p>
                  <p className="text-sm text-gray-500">Add and update rooms</p>
                </div>
              </Link>

              <Link
                to="/bookings"
                className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <div className="bg-purple-100 rounded-full p-3 mr-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">View Bookings</p>
                  <p className="text-sm text-gray-500">Manage all bookings</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Guest Dashboard with Rooms
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="container mx-auto px-4">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {currentUser.firstName}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Find your perfect room and book your next stay
              </p>
            </div>
            <div className="hidden md:block">
              <svg className="w-24 h-24 text-blue-200 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Available Rooms</p>
                <p className="text-3xl font-bold text-green-600">{availableRooms.length}</p>
              </div>
              <div className="bg-green-100 rounded-full p-3">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">My Bookings</p>
                <p className="text-3xl font-bold text-purple-600">{activeBookings.length}</p>
              </div>
              <div className="bg-purple-100 rounded-full p-3">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <Link
            to="/bookings"
            className="bg-blue-600 text-white rounded-lg shadow p-6 hover:bg-blue-700 transition cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">View My</p>
                <p className="text-2xl font-bold">Bookings</p>
              </div>
              <div className="bg-blue-500 rounded-full p-3">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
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
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Available Rooms</h2>
          <p className="text-gray-600">Found {filteredRooms.length} room(s)</p>
        </div>

        {filteredRooms.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No rooms found matching your criteria</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSearchType('');
                setPriceRange('');
                setShowAvailableOnly(false);
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear All Filters
            </button>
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
      </div>
    </div>
  );
};

export default Dashboard;
