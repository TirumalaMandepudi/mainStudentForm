import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Nav from './Nav';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">

            {/* Sidebar - fixed and full height */}
            <div className={`transition-all duration-300 ease-in-out hidden md:block ${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}`}>
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 w-full overflow-hidden">

                {/* Top Navbar */}
                <Nav toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#f8f9fa] p-6 hide-scrollbar">
                    {/* Outlet renders the matched child route (e.g. AdminDashboard) */}
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default AdminLayout;
