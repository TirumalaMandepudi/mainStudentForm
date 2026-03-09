import { useEffect, useState } from "react";
import axios from "axios";

function Mainbar({ page }) {

  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {

    if (page === "All Students") {

      axios
        .get("http://127.0.0.1:8000/api/students/")
        .then((res) => {
          setStudents(res.data);
        })
        .catch((err) => console.error(err));

    }

  }, [page]);

  const toggleSelect = (id) => {

    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }

  };

  const deleteSelected = () => {

    const remaining = students.filter(
      (student) => !selected.includes(student.id)
    );

    setStudents(remaining);
    setSelected([]);

  };

  if (page !== "All Students") {
    return <div className="flex-1 bg-white rounded-xl shadow p-6"></div>;
  }

  return (
    <div className="flex-1 bg-white rounded-2xl shadow-lg p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-2xl font-bold text-indigo-600">
            Students
          </h2>

          <p className="text-sm text-gray-500">
            Manage all student records
          </p>
        </div>

        <div className="flex items-center gap-3">

          {selected.length > 0 && (
            <button
              onClick={deleteSelected}
              className="px-4 py-2 rounded-lg bg-red-500 text-white 
              hover:bg-red-600 transition shadow"
            >
              Delete Selected ({selected.length})
            </button>
          )}

          <input
            placeholder="Search student..."
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm 
            focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          />

        </div>

      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-xl">

        <table className="w-full">

          <thead className="bg-indigo-50 text-gray-700 text-sm">

            <tr>

              <th className="p-4">
                <input type="checkbox" />
              </th>

              <th className="p-4 text-left">Student</th>

              <th className="p-4 text-left">Email</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Actions</th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <tr
                key={student.id}
                className="border-t hover:bg-gray-50 transition"
              >

                {/* Checkbox */}
                <td className="p-4">

                  <input
                    type="checkbox"
                    checked={selected.includes(student.id)}
                    onChange={() => toggleSelect(student.id)}
                    className="w-4 h-4 accent-indigo-600"
                  />

                </td>

                {/* Name */}
                <td className="p-4 font-medium text-gray-700">

                  <div className="flex flex-col">

                    {student.name}

                    <span className="text-xs text-gray-400">
                      ID: {student.id}
                    </span>

                  </div>

                </td>

                {/* Email */}
                <td className="p-4 text-gray-600">
                  {student.email}
                </td>

                {/* Status */}
                <td className="p-4">

                  <span className="px-3 py-1 text-xs font-semibold 
                  bg-green-100 text-green-600 rounded-full">

                    Active

                  </span>

                </td>

                {/* Actions */}
                <td className="p-4 flex gap-2">

                  <button className="px-3 py-1 text-sm rounded-md 
                  bg-blue-500 text-white hover:bg-blue-600 transition shadow-sm">

                    Edit

                  </button>

                  <button className="px-3 py-1 text-sm rounded-md 
                  bg-red-500 text-white hover:bg-red-600 transition shadow-sm">

                    Delete

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Mainbar;