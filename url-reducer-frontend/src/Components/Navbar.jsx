import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // UNCOMMENTED: useNavigate
// Using the "Fi" set (Feather Icons) for consistency with other components
import { FiMenu, FiX, FiLink } from "react-icons/fi"; 

import { useStoreContext } from "../contextApi/ContextApi"; // UNCOMMENTED: Context hook

const Navbar = () => {
  const navigate = useNavigate(); // UNCOMMENTED: Initialization of navigate hook
  const { token, setToken } = useStoreContext(); // UNCOMMENTED: Context usage
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);

  // Define the common link styles for clarity
  const navLinkBaseStyle = "hover:text-cyan-400 transition-colors duration-200 text-base font-medium";

  // UNCOMMENTED: Log out handler function
  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/"); 
    setNavbarOpen(false); 
  };
  

  return (
    // Styling: Dark background, fixed position, and subtle border
    <div className="h-16 bg-gray-900 z-50 flex items-center sticky top-0 border-b border-gray-700 shadow-xl">
      <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">
        
        {/* Logo/Brand Name */}
        <Link to="/" onClick={() => setNavbarOpen(false)}>
          <h1 className="font-extrabold text-3xl text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300 flex items-center">
            <FiLink className="mr-2" />
            Linklytics
          </h1>
        </Link>
        
        {/* Navigation Links */}
        <ul
          className={`flex sm:gap-10 gap-6 sm:items-center text-gray-300 sm:static absolute left-0 top-16 sm:shadow-none shadow-2xl z-40
            ${navbarOpen ? "h-fit p-6 sm:p-0" : "h-0 overflow-hidden"} 
            transition-all duration-300 ease-in-out
            sm:h-fit bg-gray-900 sm:w-fit w-full flex-col sm:flex-row`}
        >
          {/* Home Link */}
          <li>
            <Link
              className={`${navLinkBaseStyle} ${
                path === "/" ? "text-white font-semibold" : "text-gray-300"
              }`}
              to="/"
              onClick={() => setNavbarOpen(false)}
            >
              Home
            </Link>
          </li>
          
          {/* About Link */}
          <li>
            <Link
              className={`${navLinkBaseStyle} ${
                path === "/about" ? "text-white font-semibold" : "text-gray-300"
              }`}
              to="/about"
              onClick={() => setNavbarOpen(false)}
            >
              About
            </Link>
          </li>

          {/* New: Pricing Link (Common for SaaS) */}
          <li>
            <Link
              className={`${navLinkBaseStyle} ${
                path === "/pricing" ? "text-white font-semibold" : "text-gray-300"
              }`}
              to="/pricing"
              onClick={() => setNavbarOpen(false)}
            >
              Pricing
            </Link>
          </li>
          
          {/* Dashboard Link (Conditional Rendering) */}
          {token && (
            <li>
              <Link
                className={`${navLinkBaseStyle} ${
                  path === "/dashboard" ? "text-white font-semibold" : "text-gray-300"
                }`}
                to="/dashboard"
                onClick={() => setNavbarOpen(false)}
              >
                Dashboard
              </Link>
            </li>
          )}

          {/* Authentication Buttons (Aligned right on desktop) */}
          <div className="sm:ml-8 flex flex-col sm:flex-row gap-4 sm:gap-0">
             {/* Primary CTA (If not logged in) */}
             {/* Using Get Started as Register/Primary CTA when not logged in */}
             {!token && (
              <Link to="/register" onClick={() => setNavbarOpen(false)}>
                <button
                  className="w-full sm:w-32 text-center font-semibold px-4 py-2 rounded-lg 
                             text-white bg-blue-600 hover:bg-blue-500 transition-colors duration-200 shadow-md">
                  Get Started
                </button>
              </Link>
            )}

            {/* Log In Button (Optional secondary CTA, if not logged in) */}
            {!token && (
              <Link to="/login" onClick={() => setNavbarOpen(false)}>
                <button
                  className="w-full sm:w-24 text-center font-semibold px-4 py-2 rounded-lg sm:ml-4
                            text-blue-400 border border-blue-400 hover:bg-blue-400 hover:text-gray-900 transition-colors duration-200">
                  Log In
                </button>
              </Link>
            )}

            {/* Log Out Button (Visible only when logged in) */}
            {token && (
              <button
                onClick={onLogOutHandler}
                className="w-full sm:w-24 text-center font-semibold px-4 py-2 rounded-lg 
                           text-white bg-red-600 hover:bg-red-500 transition-colors duration-200 shadow-md sm:ml-4"> 
                LogOut
              </button>
            )}
          </div>
        </ul>
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="sm:hidden flex items-center text-gray-300 hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {navbarOpen ? (
            <FiX className="text-3xl" />
          ) : (
            <FiMenu className="text-3xl" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;