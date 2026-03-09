// pages/Dashboard.jsx
function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Dashboard Overview</h2>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h3 className="text-2xl font-bold text-indigo-600">245</h3>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500 text-sm">Internship Completed</p>
          <h3 className="text-2xl font-bold text-green-600">120</h3>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500 text-sm">Higher Studies</p>
          <h3 className="text-2xl font-bold text-blue-600">78</h3>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500 text-sm">Career Planning Abroad</p>
          <h3 className="text-2xl font-bold text-purple-600">32</h3>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;