import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';
import StudentTable from '../components/Admin/StudentTable';
import StudentFormModal from '../components/Admin/StudentFormModal';

const AdminDashboard = ({ pageTitle = "Dashboard", description = "Overview of all student records." }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Dashboard Greeting State
    
    const [timeInfo, setTimeInfo] = useState({ time: '', date: '', greeting: '' });

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();

            // Format time: "10:30 AM"
            const timeOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
            const timeStr = now.toLocaleTimeString('en-US', timeOptions);

            // Format date: "Monday, Mar 9, 2026"
            const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
            const dateStr = now.toLocaleDateString('en-US', dateOptions);

            // Generate greeting
            const hour = now.getHours();
            let greetingStr = 'Good Evening';
            if (hour < 12) greetingStr = 'Good Morning';
            else if (hour < 18) greetingStr = 'Good Afternoon';

            setTimeInfo({ time: timeStr, date: dateStr, greeting: greetingStr });
        };

        updateTime();
        const timerId = setInterval(updateTime, 60000); // update every minute

        return () => clearInterval(timerId);
    }, []);

    // Pagination
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    // Filters from layout context
    const { filters, userName } = useOutletContext() || { filters: {} };

    // Reset pagination when filters change
    useEffect(() => {
        setPage(1);
    }, [filters]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);

    const fetchStudents = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            // Build query string, drop empty params
            const params = new URLSearchParams();
            params.append('page', page);

            if (filters) {
                Object.entries(filters).forEach(([key, value]) => {
                    if (value) params.append(key, value);
                });
            }

            const response = await axios.get(`http://localhost:8000/api/admin/students/?${params.toString()}`);

            setStudents(response.data.results || response.data);
            if (response.data.count !== undefined) {
                setTotalCount(response.data.count);
                setTotalPages(Math.ceil(response.data.count / 10)); // assuming page_size=10
            }
        } catch (err) {
            console.error(err);
            setError('Failed to fetch students data. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [page, filters]);

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setPage(newPage);
        }
    };

    const handleViewDetails = (student) => {
        setSelectedStudent(student);
        setIsModalOpen(true);
    };

    const handleDelete = async (studentId) => {
        if (window.confirm('Are you sure you want to delete this student record?')) {
            try {
                await axios.delete(`http://localhost:8000/api/admin/students/${studentId}/`);
                fetchStudents(); // Refresh data
            } catch (err) {
                console.error(err);
                alert('Failed to delete student.');
            }
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedStudent(null);
        fetchStudents(); // Refresh in case of edits
    };

    const isDashboard = pageTitle === "Dashboard";

    return (
        <div className="flex flex-col h-full">
            <header className="bg-white shadow rounded-lg mb-6 border border-gray-200">
                <div className="px-6 py-5 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            {isDashboard ? `${timeInfo.greeting}, ${userName || 'Admin'}!` : pageTitle}
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            {isDashboard ? "Here is the summary of your school, tracked metrics, and records." : description}
                        </p>
                    </div>
                    {isDashboard && (
                        <div className="text-right hidden sm:block">
                            <p className="text-lg font-semibold text-teal-600">{timeInfo.time}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{timeInfo.date}</p>
                        </div>
                    )}
                </div>
            </header>

            <main className="flex-1 w-full mx-auto">
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                {/* Only render Table and Pagination if this is NOT the dashboard */}
                {!isDashboard && (
                    <div className="mt-8 bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                        <StudentTable
                            students={students}
                            loading={loading}
                            onView={handleViewDetails}
                            onDelete={handleDelete}
                            hideStudentInfo={isDashboard}
                        />

                        {/* Pagination Controls */}
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                            <div className="flex-1 flex justify-between sm:hidden">
                                <button
                                    onClick={() => handlePageChange(page - 1)}
                                    disabled={page === 1}
                                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === totalPages || totalPages === 0}
                                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm text-gray-700">
                                        Showing <span className="font-medium">{students.length > 0 ? (page - 1) * 10 + 1 : 0}</span> to <span className="font-medium">{Math.min(page * 10, totalCount)}</span> of <span className="font-medium">{totalCount}</span> results
                                    </p>
                                </div>
                                <div>
                                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                        <button
                                            onClick={() => handlePageChange(page - 1)}
                                            disabled={page === 1}
                                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Previous
                                        </button>
                                        <button
                                            disabled
                                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700"
                                        >
                                            {page} / {totalPages || 1}
                                        </button>
                                        <button
                                            onClick={() => handlePageChange(page + 1)}
                                            disabled={page === totalPages || totalPages === 0}
                                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Next
                                        </button>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {isModalOpen && (
                <StudentFormModal
                    student={selectedStudent}
                    onClose={closeModal}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
