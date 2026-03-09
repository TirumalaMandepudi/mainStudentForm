import React, { useState } from 'react';
import axios from 'axios';

const StudentFormModal = ({ student, onClose }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        full_name: student?.full_name || '',
        father_name: student?.father_name || '',
        email: student?.email || '',
        mobile: student?.mobile || '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = async () => {
        setLoading(true);
        setError('');
        try {
            if (student && student.id) {
                // Edit existing student basic info
                await axios.patch(`http://localhost:8000/api/admin/students/${student.id}/`, formData);
                setIsEditing(false);
                onClose(); // Close and refresh
            }
        } catch (err) {
            console.error(err);
            setError('Failed to save changes.');
        } finally {
            setLoading(false);
        }
    };

    if (!student) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
                    <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="sm:flex sm:items-start">
                            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                <h3 className="text-xl leading-6 font-medium text-gray-900" id="modal-title">
                                    Student Details: {student.full_name}
                                </h3>

                                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                                <div className="mt-4 border-t border-gray-200 pt-4">
                                    {/* Basic Info */}
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="text-md font-semibold text-gray-700">Personal Information</h4>
                                        {!isEditing && (
                                            <button onClick={() => setIsEditing(true)} className="text-blue-600 text-sm hover:underline">Edit</button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs text-gray-500">Full Name</label>
                                            {isEditing ? (
                                                <input type="text" name="full_name" value={formData.full_name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                                            ) : (
                                                <p className="text-sm text-gray-900 font-medium">{student.full_name}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500">Father's Name</label>
                                            {isEditing ? (
                                                <input type="text" name="father_name" value={formData.father_name} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                                            ) : (
                                                <p className="text-sm text-gray-900 font-medium">{student.father_name}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500">Email</label>
                                            {isEditing ? (
                                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                                            ) : (
                                                <p className="text-sm text-gray-900 font-medium">{student.email}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500">Mobile</label>
                                            {isEditing ? (
                                                <input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                                            ) : (
                                                <p className="text-sm text-gray-900 font-medium">{student.mobile}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Academic Info */}
                                    <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Academic Information</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-md">
                                        <div><span className="block text-xs text-gray-500">College Code</span><span className="text-sm">{student.academic_info?.college_code || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Course</span><span className="text-sm">{student.academic_info?.course || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Academic Year</span><span className="text-sm">{student.academic_info?.academic_year || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Study Year</span><span className="text-sm">{student.academic_info?.study_year || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">CGPA/Percentage</span><span className="text-sm font-bold text-green-600">{student.academic_info?.cgpa || 'N/A'}</span></div>
                                    </div>

                                    {/* Future Plan */}
                                    <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Future Plan & Goals</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-md">
                                        <div><span className="block text-xs text-gray-500">Plan After Graduation</span><span className="text-sm">{student.future_plan?.plan_after_graduation || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Career Goal</span><span className="text-sm">{student.future_plan?.career_goal || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Abroad Interest</span><span className="text-sm">{student.future_plan?.abroad_interest || 'N/A'}</span></div>
                                        {student.future_plan?.preferred_country && (
                                            <div><span className="block text-xs text-gray-500">Preferred Country</span><span className="text-sm">{student.future_plan?.preferred_country}</span></div>
                                        )}
                                    </div>

                                    {/* Additional Info */}
                                    <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Experience & Certifications</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-md">
                                        <div><span className="block text-xs text-gray-500">Internship Completed</span><span className="text-sm">{student.additional_info?.internship_completed || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Internship Interest</span><span className="text-sm">{student.additional_info?.internship_interest || 'N/A'}</span></div>
                                        <div><span className="block text-xs text-gray-500">Certifications</span><span className="text-sm">{student.additional_info?.certification || 'N/A'}</span></div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-200">
                        {isEditing ? (
                            <>
                                <button type="button" onClick={handleSave} disabled={loading} className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm">
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button type="button" onClick={() => setIsEditing(false)} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                                Close
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentFormModal;
