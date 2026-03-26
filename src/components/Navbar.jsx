import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
  const { currentUser, logout, isAuthenticated, isStaff } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to={isAuthenticated ? "/dashboard" : "/"} 
            className="text-2xl font-bold hover:text-blue-100 transition"
            onClick={() => setIsMenuOpen(false)}
          >
            🏨 Hotel Manager
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to="/dashboard"
                  className="block py-2 px-4 hover:bg-blue-700 rounded transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                
                {isStaff && (
                  <Link
                    to="/rooms"
                    className="block py-2 px-4 hover:bg-blue-700 rounded transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Rooms
                  </Link>
                )}
                
                <Link
                  to="/bookings"
                  className="block py-2 px-4 hover:bg-blue-700 rounded transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Bookings
                </Link>
                
                <div className="border-t border-blue-400 pt-2 mt-2">
                  <div className="px-4 py-2">
                    <div className="font-semibold">
                      {currentUser.firstName} {currentUser.lastName}
                    </div>
                    <div className="text-blue-200 text-xs">
                      {currentUser.role}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left py-2 px-4 hover:bg-blue-700 rounded transition font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  className="block py-2 px-4 hover:bg-blue-700 rounded transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block py-2 px-4 bg-blue-700 hover:bg-blue-800 rounded transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
