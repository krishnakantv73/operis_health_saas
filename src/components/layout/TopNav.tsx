import { Menu } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.tsx';
import { useNavigate, NavLink } from 'react-router-dom';

interface Props {
  toggleSidebar: () => void;
}

const TopNav: React.FC<Props> = ({ toggleSidebar }) => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="p-2 rounded hover:bg-slate-100">
              <Menu />
            </button>

            <nav className="hidden sm:flex items-center gap-3">
              <NavLink to="/dashboard" className="text-sm text-slate-600 hover:text-slate-900">Dashboard</NavLink>
              <NavLink to="/appointments" className="text-sm text-slate-600 hover:text-slate-900">Appointments</NavLink>
            </nav>

            <button onClick={handleLogout} className="ml-2 px-3 py-1 text-sm bg-red-500 text-white rounded">Logout</button>
          </div>

          <div className="flex-1 px-4">
            <div className="max-w-xl mx-auto">
              <input
                className="w-full px-3 py-2 border rounded-md text-sm bg-slate-50"
                placeholder="Search Doctors, Specialities, Conditions etc."
                aria-label="Search"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src="/logo192.png" alt="logo" className="h-8 w-8 rounded" />
              <div className="hidden sm:block">
                <div className="text-sm font-semibold">CareNexus</div>
                <div className="text-xs text-slate-500">Hospital SaaS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;