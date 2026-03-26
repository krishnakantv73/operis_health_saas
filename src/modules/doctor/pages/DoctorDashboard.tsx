import React from "react";

const DoctorDashboard = () => {
  const stats = [
    { label: "Today's Appointments", value: 12 },
    { label: "Pending Prescriptions", value: 5 },
    { label: "Completed Visits", value: 28 },
  ];

  const appointments = [
    { id: 1, patient: "Ravi Kumar", time: "10:00 AM", status: "WAITING" },
    { id: 2, patient: "Priya Sharma", time: "11:30 AM", status: "IN_PROGRESS" },
    { id: 3, patient: "Anil Das", time: "1:00 PM", status: "COMPLETED" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm border"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <h2 className="text-2xl font-semibold mt-2">{stat.value}</h2>
          </div>
        ))}
      </div>

      {/* Appointment Table */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">Today's Appointments</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-slate-500 text-sm">
              <th className="py-2">Patient</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="border-b">
                <td className="py-3">{appt.patient}</td>
                <td>{appt.time}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      appt.status === "WAITING"
                        ? "bg-yellow-100 text-yellow-600"
                        : appt.status === "IN_PROGRESS"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {appt.status}
                  </span>
                </td>
                <td>
                  <button className="bg-blue-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-blue-700 transition">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorDashboard;