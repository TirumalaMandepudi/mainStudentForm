import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Nav from './Nav';
import AdminFilters from './Admin/AdminFilters';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
    
    // Admin Profile name state
    const [userName, setUserName] = useState("Jane Cooper");

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setSidebarOpen(true);
            } else {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Global filters mapped out for every page
    const [filters, setFilters] = useState({
        search: '',
        full_name: '',
        mobile: '',
        cgpa: '',
        department: '',
        year_of_study: '',
        plan_after_graduation: '',
        career_goal: '',
        abroad_interest: '',
        internship_completed: '',
        internship_interest: '',
        certification: ''
    });

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const location = useLocation();
    const isDashboard = location.pathname.endsWith('dashboard');

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 transition-opacity md:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar Container */}
            <div
                className={`fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out bg-white md:relative md:flex shrink-0 border-r border-gray-200 ${sidebarOpen
                    ? 'translate-x-0 w-64 shadow-2xl md:shadow-none'
                    : '-translate-x-full w-64 md:translate-x-0 md:w-0 overflow-hidden'
                    }`}
            >
                <Sidebar userName={userName} setUserName={setUserName} closeSidebar={() => { if (window.innerWidth < 768) setSidebarOpen(false); }} />
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 w-full overflow-hidden">

                {/* Top Navbar */}
                <Nav toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#f8f9fa] p-6 hide-scrollbar flex flex-col">

                    {isDashboard ? (
                        <div className="flex flex-col xl:flex-row gap-6 h-full">
                            <div className="flex-1 flex flex-col min-w-0">
                                <Outlet context={{ filters, userName }} />
                            </div>
                            <div className="w-full xl:w-80 shrink-0">
                                <AdminFilters filters={filters} onFilterChange={handleFilterChange} layout="sidebar" />
                            </div>
                        </div>
                    ) : (
                        <>
                            <AdminFilters filters={filters} onFilterChange={handleFilterChange} layout="horizontal" />

                            {/* Outlet renders the matched child route and receives context filters */}
                            <div className="mt-6 flex-1">
                                <Outlet context={{ filters, userName }} />
                            </div>
                        </>
                    )}

                </main>

            </div>
        </div>
    );
};

export default AdminLayout;
