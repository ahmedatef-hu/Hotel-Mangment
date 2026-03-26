import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout, isAuthenticated, isStaff } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="text-2xl font-bold hover:text-blue-100 transition">
            🏨 Hotel Manager
          </Link>

          <div className="flex items-center space-x-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="hover:text-blue-200 transition font-medium">
                  Dashboard
                </Link>
                
                {isStaff && (
                  <Link to="/rooms" className="hover:text-blue-200 transition font-medium">
                    Rooms
                  </Link>
                )}
                
                <Link to="/bookings" className="hover:text-blue-200 transition font-medium">
                  Bookings
                </Link>
                
                <div className="flex items-center space-x-4 border-l border-blue-400 pl-6 ml-2">
                  <div className="text-sm">
                    <div className="font-semibold">
                      {currentUser.firstName} {currentUser.lastName}
                    </div>
                    <div className="text-blue-200 text-xs">
                      {currentUser.role}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200 transition font-medium">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition font-medium"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
