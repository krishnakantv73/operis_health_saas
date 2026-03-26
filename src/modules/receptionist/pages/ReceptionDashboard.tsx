import React, { useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext.tsx';

const ReceptionDashboard: React.FC = () => {
  const auth = useContext(AuthContext);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Receptionist Dashboard</h1>
      </div>

      <p className="text-sm text-slate-600">Welcome, {auth?.user?.id}</p>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="font-semibold mb-3">Receptionist Features:</h3>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li>Schedule Appointments</li>
          <li>Patient Check-in</li>
          <li>Front Desk Management</li>
        </ul>
      </div>
    </div>
  );
};

export default ReceptionDashboard;
