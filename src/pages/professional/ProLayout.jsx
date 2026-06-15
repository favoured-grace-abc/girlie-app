import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/professional', label: 'Dashboard', icon: '📊' },
  { path: '/professional/services', label: 'My Services', icon: '💇‍♀️' },
  { path: '/professional/portfolio', label: 'Portfolio', icon: '🖼️' },
  { path: '/professional/availability', label: 'Availability', icon: '📅' },
  { path: '/professional/bookings', label: 'Bookings', icon: '📋' },
  { path: '/professional/earnings', label: 'Earnings', icon: '💰' },
  { path: '/professional/reviews', label: 'Reviews', icon: '⭐' },
];

const ProLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className={`bg-gray-900 text-white w-64 flex-shrink-0 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="p-6">
          <Link to="/professional" className="text-2xl font-bold text-pink-400">Pro Panel</Link>
        </div>
        <div className="px-6 pb-4 border-b border-gray-800">
          <p className="text-sm font-medium text-white truncate">{user?.name}</p>
          <p className="text-xs text-gray-400">Professional</p>
        </div>
        <nav className="space-y-1 px-3 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                location.pathname === item.path
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 w-64 p-6 border-t border-gray-800">
          <Link to="/" className="text-pink-400 text-sm hover:underline">Back to App</Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between lg:hidden">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-2xl">☰</button>
          <Link to="/professional" className="text-xl font-bold text-pink-500">Pro Panel</Link>
          <div />
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ProLayout;
