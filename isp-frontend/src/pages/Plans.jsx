import React, { useEffect, useState } from 'react';
import api from '../api';
import { Plus, Zap } from 'lucide-react';

const Plans = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await api.get('/plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans', error);
      setPlans([
        { id: 1, name: 'Basic Cable', speedMbps: 100, price: 49.99, validityDays: 30, active: true },
        { id: 2, name: 'Ultra Fiber', speedMbps: 500, price: 69.99, validityDays: 30, active: true },
        { id: 3, name: 'Gigabit Pro', speedMbps: 1000, price: 99.99, validityDays: 30, active: true },
      ]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Internet Plans</h2>
          <p className="text-neutral-400 mt-1">Configure available speed tiers and pricing.</p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <Plus size={20} />
          <span>Create Plan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 relative overflow-hidden group hover:border-purple-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-purple-500 group-hover:scale-125 transition-transform">
              <Zap size={100} />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-1">{p.name}</h3>
              <div className="flex items-end gap-1 mb-4">
                <span className="text-4xl font-black text-white">${p.price}</span>
                <span className="text-neutral-500 mb-1">/{p.validityDays} days</span>
              </div>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 text-sm">Speed</span>
                  <span className="text-white font-medium">{p.speedMbps} Mbps</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 text-sm">Status</span>
                  <span className={`text-sm font-medium ${p.active ? 'text-green-400' : 'text-red-400'}`}>
                    {p.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-neutral-800 text-white font-medium hover:bg-neutral-700 transition-colors border border-neutral-700">
                  Edit
                </button>
                <button className="flex-1 py-2 rounded-lg bg-neutral-800 text-red-400 font-medium hover:bg-neutral-700 transition-colors border border-neutral-700">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
