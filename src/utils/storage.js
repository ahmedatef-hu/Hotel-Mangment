// Utility functions for localStorage operations

export const storage = {
  // Users
  getUsers: () => {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  },
  
  setUsers: (users) => {
    localStorage.setItem('users', JSON.stringify(users));
  },
  
  // Current User
  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },
  
  setCurrentUser: (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  
  removeCurrentUser: () => {
    localStorage.removeItem('currentUser');
  },
  
  // Rooms
  getRooms: () => {
    const rooms = localStorage.getItem('rooms');
    return rooms ? JSON.parse(rooms) : [];
  },
  
  setRooms: (rooms) => {
    localStorage.setItem('rooms', JSON.stringify(rooms));
  },
  
  // Bookings
  getBookings: () => {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
  },
  
  setBookings: (bookings) => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  },
};

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
