
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi"; 

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
    setMenuOpen(false); 
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-gray-100 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-blue-600 font-bold text-lg">
              CMS Panel
            </Link>
            <div className="hidden md:flex gap-4">
              {!isLoggedIn && (
                <>
                  <Link to="/" className="text-blue-600">Home</Link>
                  <Link to="/about" className="text-blue-600">About</Link>
                  <Link to="/contact" className="text-blue-600">Contact</Link>
                  <Link to="/services" className="text-blue-600">WADEMO Services</Link>
                </>
              )}
            </div>
          </div>

          <div className="hidden md:flex">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="bg-blue-600 text-white px-4 py-1 rounded">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {!isLoggedIn && (
            <>
              <Link to="/" className="block text-blue-600">Home</Link>
              <Link to="/about" className="block text-blue-600">About</Link>
              <Link to="/contact" className="block text-blue-600">Contact</Link>
              <Link to="/services" className="block text-blue-600">WADEMO Services</Link>
            </>
          )}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="block bg-blue-600 text-white px-4 py-1 rounded"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
