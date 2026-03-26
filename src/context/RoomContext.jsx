import { createContext, useContext, useState, useEffect } from 'react';
import { storage, generateId } from '../utils/storage';
import { initialRooms } from '../data/initialData';

const RoomContext = createContext();

export const useRooms = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRooms must be used within RoomProvider');
  }
  return context;
};

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    // Load rooms from localStorage or use initial data
    let storedRooms = storage.getRooms();
    if (storedRooms.length === 0) {
      storedRooms = initialRooms;
      storage.setRooms(storedRooms);
    }
    setRooms(storedRooms);
  }, []);

  const addRoom = (roomData) => {
    const newRoom = {
      id: generateId(),
      ...roomData,
      status: 'Available'
    };
    
    const updatedRooms = [...rooms, newRoom];
    setRooms(updatedRooms);
    storage.setRooms(updatedRooms);
    
    return { success: true, room: newRoom };
  };

  const updateRoom = (roomId, updates) => {
    const updatedRooms = rooms.map(room =>
      room.id === roomId ? { ...room, ...updates } : room
    );
    
    setRooms(updatedRooms);
    storage.setRooms(updatedRooms);
    
    return { success: true };
  };

  const updateRoomStatus = (roomId, status) => {
    return updateRoom(roomId, { status });
  };

  const getRoomById = (roomId) => {
    return rooms.find(room => room.id === roomId);
  };

  const getAvailableRooms = () => {
    return rooms.filter(room => room.status === 'Available');
  };

  const value = {
    rooms,
    addRoom,
    updateRoom,
    updateRoomStatus,
    getRoomById,
    getAvailableRooms
  };

  return (
    <RoomContext.Provider value={value}>
      {children}
    </RoomContext.Provider>
  );
};
