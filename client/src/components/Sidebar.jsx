import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, Settings, Wallet } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: 'Transactions', path: '/transactions', icon: <Receipt className="h-5 w-5" /> },
    // { name: 'Reports', path: '/reports', icon: <PieChart className="h-5 w-5" /> },
    // { name: 'Settings', path: '/settings', icon: <Settings className="h-5 w-5" /> },
  ];

  return (
    <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-900 lg:flex h-full">
      <div className="flex h-16 items-center justify-center border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white shadow-glow">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Track<span className="text-primary-400">It</span></span>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 translate-x-1'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 hover:translate-x-1'
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
      
    </aside>
  );
};

export default Sidebar;
