// import StudentForm from "./components/StudentForm";
// // import Admin from './components/Adminpanel'
// function App() {
//   return (
//     <div>
//       <StudentForm/>
     
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

        {/* Admin layout acts as a wrapper */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard pageTitle="Dashboard" description="Overview of all student records." />} />
          <Route path="students" element={<AdminDashboard pageTitle="Students" description="View and manage all enrolled students." />} />
          <Route path="academic-info" element={<AdminDashboard pageTitle="Academic Information" description="Review students' academic performance and courses." />} />
          <Route path="student-interest" element={<AdminDashboard pageTitle="Student Interest" description="Track student interests and extracurriculars." />} />
          <Route path="future-planning" element={<AdminDashboard pageTitle="Future Planning" description="Monitor students' future academic and career plans." />} />
          <Route path="additional-info" element={<AdminDashboard pageTitle="Additional Information" description="View supplementary student data." />} />
          <Route path="*" element={<div className="p-8 text-center text-gray-500">Page under construction...</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;