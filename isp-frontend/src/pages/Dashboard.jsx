import React from 'react';
import { Users, Zap, FileText, AlertCircle } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-neutral-800 p-6 rounded-2xl border border-neutral-700 shadow-lg hover:border-neutral-500 transition-all cursor-pointer group">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-neutral-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white transition-transform group-hover:scale-105">{value}</h3>
      </div>
      <div className={`p-4 rounded-xl ${color} bg-opacity-20`}>
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white tracking-tight">System Overview</h2>
        <p className="text-neutral-400 mt-2">Welcome to the ISP Automation Layer.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Customers" value="1,248" icon={<Users className="text-blue-400" size={24} />} color="bg-blue-400" />
        <StatCard title="Active Plans" value="12" icon={<Zap className="text-purple-400" size={24} />} color="bg-purple-400" />
        <StatCard title="Unpaid Bills" value="45" icon={<FileText className="text-orange-400" size={24} />} color="bg-orange-400" />
        <StatCard title="Open Complaints" value="7" icon={<AlertCircle className="text-red-400" size={24} />} color="bg-red-400" />
      </div>

      <div className="bg-neutral-800 rounded-2xl border border-neutral-700 p-6">
        <h3 className="text-xl font-bold mb-4">Actions Log</h3>
        <ul className="space-y-4">
          <li className="flex items-center text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 mr-3"></span>
            <span className="text-neutral-300 flex-1">Automatically generated 34 monthly bills.</span>
            <span className="text-neutral-500">2 mins ago</span>
          </li>
          <li className="flex items-center text-sm">
            <span className="w-2 h-2 rounded-full bg-red-400 mr-3"></span>
            <span className="text-neutral-300 flex-1">Suspended user ID #492 due to missed payments.</span>
            <span className="text-neutral-500">1 hour ago</span>
          </li>
          <li className="flex items-center text-sm">
            <span className="w-2 h-2 rounded-full bg-blue-400 mr-3"></span>
            <span className="text-neutral-300 flex-1">Auto-activated user ID #211 after payment received.</span>
            <span className="text-neutral-500">3 hours ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
