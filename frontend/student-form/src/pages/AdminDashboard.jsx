import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import AdminFilters from '../components/Admin/AdminFilters';
import StudentTable from '../components/Admin/StudentTable';
import StudentFormModal from '../components/Admin/StudentFormModal';

const AdminDashboard = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Pagination
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    // Filters
    const [filters, setFilters] = useState({
        search: '',
        department: '',
        year_of_study: '',
        plan_after_graduation: '',
        career_goal: '',
        abroad_interest: '',
        internship_completed: '',
        internship_interest: '',
        certification: ''
    });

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

            Object.entries(filters).forEach(([key, value]) => {
                if (value) params.append(key, value);
            });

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

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setPage(1); // Reset to first page on filter change
    };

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

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <p className="mt-1 text-sm text-gray-500">Manage student records, filter specific student cohorts, and more.</p>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                <AdminFilters filters={filters} onFilterChange={handleFilterChange} />

                <div className="mt-8 bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                    <StudentTable
                        students={students}
                        loading={loading}
                        onView={handleViewDetails}
                        onDelete={handleDelete}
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
