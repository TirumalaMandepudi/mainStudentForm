import React from 'react';
import { FiSearch, FiMenu, FiBell, FiMessageSquare } from 'react-icons/fi';

function Nav({ toggleSidebar }) {
  return (
    <header className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100 z-10 w-full">

      {/* Left side: Hamburger (Mobile/Tablet) and Search bar */}
      <div className="flex items-center flex-1">
        <button
          onClick={toggleSidebar}
          className="mr-4 text-gray-500 hover:text-gray-700 md:hidden focus:outline-none"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        {/* Search Input styled like reference */}
        <div className="relative w-full max-w-sm hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-teal-500 focus:border-teal-500 sm:text-sm transition-colors"
            placeholder="Search"
          />
        </div>
      </div>

      {/* Right side: Flags, Notifications, Profile snippet (or just icons based on ref) */}
      <div className="flex items-center space-x-4 ml-4">

        {/* Language flag mock */}
        <button className="flex items-center justify-center bg-gray-100 rounded-full w-8 h-8 focus:outline-none hover:bg-gray-200">
          <img src="https://flagcdn.com/w20/us.png" alt="English" className="w-5 h-auto rounded-sm" />
        </button>

        {/* Icons */}
        <button className="text-gray-400 hover:text-gray-600 focus:outline-none relative">
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
          <FiBell className="w-5 h-5" />
        </button>

        <button className="text-gray-400 hover:text-gray-600 focus:outline-none">
          <FiMessageSquare className="w-5 h-5" />
        </button>

        {/* Small avatar block for Topbar if needed, reference has 'Jane Cooper' in Sidebar only, 
            so maybe just a gear icon here */}
        <button className="text-gray-400 hover:text-gray-600 focus:outline-none hidden sm:block">
          <img src="https://ui-avatars.com/api/?name=Jane+Cooper&background=FDBA74&color=C2410C&rounded=true" alt="User" className="w-8 h-8 rounded-full" />
        </button>
      </div>

    </header>
  );
}

export default Nav;