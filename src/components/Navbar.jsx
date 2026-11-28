
import React from "react";
import { NavLink } from "react-router";

function Navbar() {
 
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">
              S
            </div>

            <span className="text-2xl font-extrabold text-gray-800">
              Sky<span className="text-sky-500">Mart</span>
            </span>
          </NavLink>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink className ={({isActive}) => {
                return isActive ? "text-sky-500 font-semibold" : "text-gray-600 hover:text-sky-500 transition duration-200"
            }} to="/main" end> Home</NavLink>
            <NavLink className ={({isActive}) => {
                return isActive ? "text-sky-500 font-semibold" : "text-gray-600 hover:text-sky-500 transition duration-200"
            }} to="shop" > Shop</NavLink>
            <NavLink className ={({isActive}) => {
                return isActive ? "text-sky-500 font-semibold" : "text-gray-600 hover:text-sky-500 transition duration-200"
            }} to="about" > About</NavLink>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">

            {/* Search Icon */}
            <button className="text-gray-600 hover:text-sky-500 text-xl">
              <i className="ri-search-line"></i>
            </button>

            {/* User Icon */}
            <button className="text-gray-600 hover:text-sky-500 text-xl">
              <i className="ri-user-line"></i>
            </button>

            {/* Cart Icon */}
            <button className="relative text-gray-600 hover:text-sky-500 text-xl">
              <i className="ri-shopping-cart-2-line"></i>

              <span className="absolute -top-2 -right-3 bg-sky-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Login Button */}
            <NavLink
              to="/login"
              className="hidden sm:block bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition duration-200"
            >
              Login
            </NavLink>

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
