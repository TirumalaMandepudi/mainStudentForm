// pages/Analytics.jsx
function Analytics() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Student Analytics</h2>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-semibold mb-3">Career Goal Distribution</h3>
          <div className="h-40 flex items-center justify-center text-gray-400">
            Chart placeholder
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="font-semibold mb-3">Plan After Graduation</h3>
          <div className="h-40 flex items-center justify-center text-gray-400">
            Chart placeholder
          </div>
        </div>

      </div>
    </div>
  );
}

export default Analytics;