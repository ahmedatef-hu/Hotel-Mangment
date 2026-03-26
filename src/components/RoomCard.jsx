import { useAuth } from '../context/AuthContext';

const RoomCard = ({ room, onBook, onUpdateStatus }) => {
  const { isStaff } = useAuth();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Booked':
        return 'bg-red-100 text-red-800';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            Room {room.roomNumber}
          </h3>
          <p className="text-gray-600">{room.type}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(room.status)}`}>
          {room.status}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-2xl font-bold text-blue-600">
          ${room.price}
          <span className="text-sm text-gray-500 font-normal">/night</span>
        </p>
      </div>

      <div className="space-y-2">
        {isStaff ? (
          <div className="flex gap-2">
            <select
              onChange={(e) => onUpdateStatus(room.id, e.target.value)}
              value={room.status}
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        ) : (
          room.status === 'Available' && (
            <button
              onClick={() => onBook(room)}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Book Now
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default RoomCard;
