// Admin.jsx
import { useState } from "react";
import Sidebar from "./Sidebar";
import Nav from "./Nav";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Analytics from "./pages/Analytics";
import Internships from "./pages/Internships";

function Admin() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard />;
    if (page === "students") return <Students />;
    if (page === "analytics") return <Analytics />;
    if (page === "internships") return <Internships />;
    return <Dashboard />;
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar setPage={setPage} />
      <div className="flex flex-col flex-1">
        <Nav />
        <div className="p-6 overflow-auto">{renderPage()}</div>
      </div>
    </div>
  );
}

export default Admin;