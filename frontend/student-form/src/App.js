// import StudentForm from "./components/StudentForm";
// import Admin from './components/Adminpanel'
// function App() {
//   return (
//     <div>
//       {/* <StudentForm/> */}
//       <Adminpanel />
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
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<div className="p-8 text-center text-gray-500">Page under construction...</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;