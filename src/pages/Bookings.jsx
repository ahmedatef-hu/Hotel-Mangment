import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useRooms } from '../context/RoomContext';
import BookingTable from '../components/BookingTable';
import Toast from '../components/Toast';
import { validateCheckInDate, validateCheckOutDate } from '../utils/validation';

const Bookings = () => {
  const { currentUser, isStaff } = useAuth();
  const { bookings, createBooking, cancelBooking, getUserBookings } = useBookings();
  const { rooms, getAvailableRooms } = useRooms();
  const location = useLocation();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [newBooking, setNewBooking] = useState({
    roomId: '',
    checkInDate: '',
    checkOutDate: '',
    userId: currentUser.id
  });
  const [bookingErrors, setBookingErrors] = useState({});
  const [bookingTouched, setBookingTouched] = useState({});

  // Auto-open modal if room was selected from Rooms page
  useEffect(() => {
    if (location.state?.selectedRoom) {
      setNewBooking(prev => ({
        ...prev,
        roomId: location.state.selectedRoom.id
      }));
      setShowCreateModal(true);
    }
  }, [location.state]);

  const displayBookings = isStaff ? bookings : getUserBookings(currentUser.id);
  const availableRooms = getAvailableRooms();

  const handleCreateBooking = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setBookingTouched({ roomId: true, checkInDate: true, checkOutDate: true });

    // Validate room
    if (!newBooking.roomId) {
      setBookingErrors(prev => ({ ...prev, roomId: 'Please select a room' }));
      setToast({ message: 'Please fix all errors', type: 'error' });
      return;
    }

    // Validate check-in date
    const checkInValidation = validateCheckInDate(newBooking.checkInDate);
    if (!checkInValidation.isValid) {
      setBookingErrors(prev => ({ ...prev, checkInDate: checkInValidation.message }));
      setToast({ message: 'Please fix all errors', type: 'error' });
      return;
    }

    // Validate check-out date
    const checkOutValidation = validateCheckOutDate(newBooking.checkInDate, newBooking.checkOutDate);
    if (!checkOutValidation.isValid) {
      setBookingErrors(prev => ({ ...prev, checkOutDate: checkOutValidation.message }));
      setToast({ message: 'Please fix all errors', type: 'error' });
      return;
    }

    const result = createBooking(newBooking);

    if (result.success) {
      setToast({ message: 'Booking created successfully!', type: 'success' });
      setShowCreateModal(false);
      setNewBooking({
        roomId: '',
        checkInDate: '',
        checkOutDate: '',
        userId: currentUser.id
      });
      setBookingErrors({});
      setBookingTouched({});
    }
  };

  const handleBookingFieldChange = (e) => {
    const { name, value } = e.target;
    setNewBooking(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    if (bookingTouched[name]) {
      validateBookingField(name, value);
    }
  };

  const handleBookingFieldBlur = (e) => {
    const { name, value } = e.target;
    setBookingTouched(prev => ({ ...prev, [name]: true }));
    validateBookingField(name, value);
  };

  const validateBookingField = (name, value) => {
    let error = '';
    
    if (name === 'roomId') {
      if (!value) {
        error = 'Please select a room';
      }
    } else if (name === 'checkInDate') {
      const validation = validateCheckInDate(value);
      if (!validation.isValid) {
        error = validation.message;
      }
    } else if (name === 'checkOutDate') {
      const validation = validateCheckOutDate(newBooking.checkInDate, value);
      if (!validation.isValid) {
        error = validation.message;
      }
    }
    
    setBookingErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const result = cancelBooking(bookingId);
      if (result.success) {
        setToast({ message: 'Booking cancelled successfully!', type: 'success' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {isStaff ? 'All Bookings' : 'My Bookings'}
          </h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Create Booking
          </button>
        </div>

        <BookingTable
          bookings={displayBookings}
          onCancel={handleCancelBooking}
        />

        {/* Create Booking Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Booking</h2>
              <form onSubmit={handleCreateBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Room <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="roomId"
                    value={newBooking.roomId}
                    onChange={handleBookingFieldChange}
                    onBlur={handleBookingFieldBlur}
                    className={`w-full px-3 py-2 border ${
                      bookingTouched.roomId && bookingErrors.roomId ? 'border-red-500' : 'border-gray-300'
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  >
                    <option value="">Choose a room</option>
                    {availableRooms.map(room => (
                      <option key={room.id} value={room.id}>
                        Room {room.roomNumber} - {room.type} (${room.price}/night)
                      </option>
                    ))}
                  </select>
                  {bookingTouched.roomId && bookingErrors.roomId && (
                    <p className="mt-1 text-xs text-red-600">{bookingErrors.roomId}</p>
                  )}
                  {!bookingErrors.roomId && bookingTouched.roomId && newBooking.roomId && (
                    <p className="mt-1 text-xs text-green-600">✓ Room selected</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-in Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="checkInDate"
                    value={newBooking.checkInDate}
                    onChange={handleBookingFieldChange}
                    onBlur={handleBookingFieldBlur}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-3 py-2 border ${
                      bookingTouched.checkInDate && bookingErrors.checkInDate ? 'border-red-500' : 'border-gray-300'
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  {bookingTouched.checkInDate && bookingErrors.checkInDate && (
                    <p className="mt-1 text-xs text-red-600">{bookingErrors.checkInDate}</p>
                  )}
                  {!bookingErrors.checkInDate && bookingTouched.checkInDate && newBooking.checkInDate && (
                    <p className="mt-1 text-xs text-green-600">✓ Valid date</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">Must be today or future date</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-out Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="checkOutDate"
                    value={newBooking.checkOutDate}
                    onChange={handleBookingFieldChange}
                    onBlur={handleBookingFieldBlur}
                    min={newBooking.checkInDate || new Date().toISOString().split('T')[0]}
                    className={`w-full px-3 py-2 border ${
                      bookingTouched.checkOutDate && bookingErrors.checkOutDate ? 'border-red-500' : 'border-gray-300'
                    } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                  {bookingTouched.checkOutDate && bookingErrors.checkOutDate && (
                    <p className="mt-1 text-xs text-red-600">{bookingErrors.checkOutDate}</p>
                  )}
                  {!bookingErrors.checkOutDate && bookingTouched.checkOutDate && newBooking.checkOutDate && (
                    <p className="mt-1 text-xs text-green-600">✓ Valid date</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">Must be after check-in date</p>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Create Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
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

export default Bookings;
