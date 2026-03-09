import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiUsers, FiBook, FiCalendar, FiFileText,
  FiSettings, FiChevronDown, FiChevronRight, FiGrid,
  FiUserPlus, FiClock, FiStar
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

// Mock User Data
const USER = {
  name: 'Jane Cooper',
  role: 'Admin',
  avatar: 'https://ui-avatars.com/api/?name=Jane+Cooper&background=FDBA74&color=C2410C&rounded=true'
};

const Sidebar = () => {
  const [openMenus, setOpenMenus] = useState({
    school: true,  // Open by default as per reference
    student: false,
    lms: false,
  });

  const toggleMenu = (menu) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  // Base link styles
  const baseLinkClasses = "flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors duration-150 ease-in-out group";
  const inactiveClasses = "text-gray-500 hover:text-gray-900 hover:bg-gray-100";
  const activeClasses = "text-white bg-teal-600 font-medium";

  // Child link styles (indented)
  const childLinkClasses = "flex items-center w-full py-2 pl-9 pr-3 text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-150 ease-in-out";
  const activeChildClasses = "text-teal-600 font-medium bg-teal-50";

  return (
    <div className="flex flex-col w-64 h-full bg-white border-r border-gray-200 overflow-y-auto hide-scrollbar">

      {/* Brand Header */}
      <div className="flex items-center px-6 py-5 border-b border-gray-100">
        <FaGraduationCap className="w-8 h-8 text-orange-500 mr-2" />
        <span className="text-xl font-bold tracking-tight text-gray-800">EduDash</span>
      </div>

      {/* User Profile Snippet */}
      <div className="px-4 py-4 mb-2">
        <div className="bg-orange-50 rounded-lg p-3 flex items-center">
          <img src={USER.avatar} alt="User Avatar" className="w-10 h-10 rounded-full bg-orange-200" />
          <div className="ml-3">
            <p className="text-sm font-semibold text-gray-900 leading-tight">{USER.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{USER.role}</p>
          </div>
          <FiChevronRight className="ml-auto text-gray-400 w-4 h-4 cursor-pointer hover:text-gray-600" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3 space-y-1 pb-8">

        {/* Dashboard - Always visible and active if matched */}
        <NavLink
          to="/admin/dashboard"
          end
          className={({ isActive }) => `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`}
        >
          <FiGrid className={`w-5 h-5 mr-3 ${inactiveClasses ? '' : 'text-current'}`} />
          Dashboard
        </NavLink>

        {/* --- Accordion Menu: School --- */}
        <div>
          <button
            onClick={() => toggleMenu('school')}
            className={`${baseLinkClasses} ${openMenus.school ? 'text-teal-600 font-medium' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`}
          >
            <FiHome className="w-5 h-5 mr-3" />
            <span className="flex-1 text-left">School</span>
            {openMenus.school ? <FiChevronDown className="w-4 h-4" /> : <FiChevronRight className="w-4 h-4" />}
          </button>

          {openMenus.school && (
            <div className="mt-1 space-y-1">
              <NavLink to="/admin/students" className={({ isActive }) => `${childLinkClasses} ${isActive ? activeChildClasses : ''}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-2 opacity-0 group-hover:opacity-100"></span>
                Student
              </NavLink>
              <NavLink to="/admin/teachers" className={({ isActive }) => `${childLinkClasses} ${isActive ? activeChildClasses : ''}`}>
                Teacher
              </NavLink>
              <NavLink to="/admin/parents" className={({ isActive }) => `${childLinkClasses} ${isActive ? activeChildClasses : ''}`}>
                Parent
              </NavLink>
              <NavLink to="/admin/lms" className={({ isActive }) => `${childLinkClasses} ${isActive ? activeChildClasses : ''}`}>
                LMS
              </NavLink>
            </div>
          )}
        </div>

        {/* --- Repeated Dropdown structure mimicking reference image --- */}
        {['Student', 'Teacher', 'Classes', 'Exam', 'Results'].map((menuLabel, idx) => {
          const menuKey = menuLabel.toLowerCase() + idx;
          return (
            <div key={menuKey}>
              <button
                onClick={() => toggleMenu(menuKey)}
                className={`${baseLinkClasses} text-gray-500 hover:text-gray-900 hover:bg-gray-100`}
              >
                <FiUsers className="w-5 h-5 mr-3 opacity-70" />
                <span className="flex-1 text-left">{menuLabel}</span>
                {openMenus[menuKey] ? <FiChevronDown className="w-4 h-4" /> : <FiChevronRight className="w-4 h-4" />}
              </button>
              {openMenus[menuKey] && (
                <div className="mt-1 space-y-1">
                  <NavLink to={`/admin/lms-${idx}`} className={childLinkClasses}>LMS</NavLink>
                </div>
              )}
            </div>
          );
        })}

        {/* Divider */}
        <div className="pt-4 pb-2">
          <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Management</p>
        </div>

        {/* Flat Links */}
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiUsers className="w-5 h-5 mr-3" /> Students</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiUserPlus className="w-5 h-5 mr-3" /> Teachers</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiUsers className="w-5 h-5 mr-3" /> Guardians</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiBook className="w-5 h-5 mr-3" /> Classes</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiFileText className="w-5 h-5 mr-3" /> Examinations</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiStar className="w-5 h-5 mr-3" /> Fees Collection</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiClock className="w-5 h-5 mr-3" /> Attendance</span>
        <span className={inactiveClasses + " " + baseLinkClasses + " cursor-not-allowed opacity-50"}><FiCalendar className="w-5 h-5 mr-3" /> Leaves</span>

      </div>
    </div>
  );
};

export default Sidebar;