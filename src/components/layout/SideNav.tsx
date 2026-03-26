import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.tsx";
import { LayoutDashboard, Users, Calendar, ClipboardList } from "lucide-react";

interface Props {
  collapsed: boolean;
}

const SideNav: React.FC<Props> = ({ collapsed }) => {
  const auth = useContext(AuthContext);
  const role = auth?.user?.role;

  const linkClass =
    "flex items-center gap-3 px-4 py-2 rounded hover:bg-slate-700 transition no-underline text-white";

  return (
    <aside className={`transition-all duration-300 min-h-screen ${collapsed ? 'w-20' : 'w-64'} p-4`}>
      <div className={`${collapsed ? '' : 'bg-white rounded shadow-sm'} overflow-hidden h-full flex flex-col`}>
        <div className={`p-3 ${collapsed ? 'flex justify-center' : ''}`}>
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <div className="text-lg font-bold">CareNexus</div>
            </div>
          ) : (
            <div className="text-lg font-bold">CN</div>
          )}
        </div>

        <div className="px-2">
          <div className="text-xs uppercase text-slate-500 px-3 mb-2">Navigation</div>
          <nav className="flex flex-col divide-y divide-slate-100 rounded">
            <NavLink
              to={`/${role?.toLowerCase() || 'doctor'}`}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-3 text-sm ${isActive ? 'bg-slate-50 border-l-4 border-teal-500' : 'hover:bg-slate-50'}`}
            >
              <LayoutDashboard size={18} />
              {!collapsed && 'Dashboard'}
            </NavLink>

            {role === 'ADMIN' && (
              <NavLink
                to="/admin/doctors"
                className={({ isActive }) => `flex items-center gap-3 px-3 py-3 text-sm ${isActive ? 'bg-slate-50 border-l-4 border-teal-500' : 'hover:bg-slate-50'}`}
              >
                <Users size={18} />
                {!collapsed && 'Doctors'}
              </NavLink>
            )}

            {role === 'RECEPTIONIST' && (
              <NavLink
                to="/reception/queue"
                className={({ isActive }) => `flex items-center gap-3 px-3 py-3 text-sm ${isActive ? 'bg-slate-50 border-l-4 border-teal-500' : 'hover:bg-slate-50'}`}
              >
                <ClipboardList size={18} />
                {!collapsed && 'Queue'}
              </NavLink>
            )}

            {role === 'DOCTOR' && (
              <NavLink
                to="/doctor/appointments"
                className={({ isActive }) => `flex items-center gap-3 px-3 py-3 text-sm ${isActive ? 'bg-slate-50 border-l-4 border-teal-500' : 'hover:bg-slate-50'}`}
              >
                <Calendar size={18} />
                {!collapsed && 'Appointments'}
              </NavLink>
            )}
          </nav>
        </div>

        <div className="mt-auto p-3">
          <div className="text-xs text-slate-400">Help & Support</div>
        </div>
      </div>
    </aside>
  );
};

export default SideNav;