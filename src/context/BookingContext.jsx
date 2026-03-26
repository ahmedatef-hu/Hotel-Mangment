import { createContext, useContext, useState, useEffect } from 'react';
import { storage, generateId } from '../utils/storage';
import { useRooms } from './RoomContext';

const BookingContext = createContext();

export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const { updateRoomStatus } = useRooms();

  useEffect(() => {
    // Load bookings from localStorage
    const storedBookings = storage.getBookings();
    setBookings(storedBookings);
  }, []);

  const createBooking = (bookingData) => {
    const newBooking = {
      id: generateId(),
      ...bookingData,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };
    
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    storage.setBookings(updatedBookings);
    
    // Update room status to Booked
    updateRoomStatus(bookingData.roomId, 'Booked');
    
    return { success: true, booking: newBooking };
  };

  const updateBooking = (bookingId, updates) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, ...updates } : booking
    );
    
    setBookings(updatedBookings);
    storage.setBookings(updatedBookings);
    
    return { success: true };
  };

  const cancelBooking = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      // Update booking status
      updateBooking(bookingId, { status: 'Cancelled' });
      
      // Update room status back to Available
      updateRoomStatus(booking.roomId, 'Available');
      
      return { success: true };
    }
    return { success: false };
  };

  const getUserBookings = (userId) => {
    return bookings.filter(booking => booking.userId === userId);
  };

  const getBookingById = (bookingId) => {
    return bookings.find(booking => booking.id === bookingId);
  };

  const value = {
    bookings,
    createBooking,
    updateBooking,
    cancelBooking,
    getUserBookings,
    getBookingById
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
