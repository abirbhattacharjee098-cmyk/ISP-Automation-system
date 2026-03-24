import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Zap, FileText, AlertCircle, LogOut } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/customers', name: 'Customers', icon: <Users size={20} /> },
        { path: '/plans', name: 'Plans', icon: <Zap size={20} /> },
        { path: '/bills', name: 'Billing', icon: <FileText size={20} /> },
        { path: '/complaints', name: 'Complaints', icon: <AlertCircle size={20} /> },
    ];

    return (
        <div className="w-64 bg-black border-r border-neutral-800 flex flex-col justify-between">
            <div>
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                        ISP Admin
                    </h1>
                </div>
                <nav className="mt-6">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center px-6 py-3 transition-colors ${
                                    isActive
                                        ? 'bg-neutral-800 text-blue-400 border-r-4 border-blue-400'
                                        : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="ml-3 font-medium">{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>
            <div className="p-4 border-t border-neutral-800">
                <button 
                    onClick={() => { localStorage.removeItem('token'); window.location.href='/login'; }}
                    className="flex w-full items-center px-4 py-2 text-neutral-400 hover:text-red-400 transition-colors"
                >
                    <LogOut size={20} />
                    <span className="ml-3 font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
