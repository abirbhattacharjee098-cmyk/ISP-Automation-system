import React, { useEffect, useState } from 'react';
import api from '../api';
import { Plus, X } from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [plans, setPlans] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    planId: ''
  });

  useEffect(() => {
    fetchCustomers();
    fetchPlans();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await api.get('/customers');
      setCustomers(response.data);
    } catch (error) {
      console.error('Error fetching customers', error);
      // Dummy data for design visualization if API fails in dev mode
      setCustomers([
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-0100', status: 'ACTIVE', plan: { name: 'Gigabit Fiber', price: 89.99 } },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-0101', status: 'SUSPENDED', plan: { name: 'Basic Cable', price: 49.99 } },
      ]);
    }
  };

  const fetchPlans = async () => {
    try {
      const response = await api.get('/plans/active');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans', error);
      setPlans([
        { id: 1, name: 'Gigabit Fiber', price: 89.99 },
        { id: 2, name: 'Basic Cable', price: 49.99 }
      ]);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.planId) {
        alert("Please select a plan.");
        return;
    }
    try {
      await api.post(`/customers/plan/${formData.planId}`, formData);
      setIsModalOpen(false);
      setFormData({ name: '', email: '', phone: '', address: '', planId: '' });
      fetchCustomers();
    } catch (error) {
      console.error('Error adding customer', error);
      alert("Failed to add customer. Ensure all fields are valid.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Customers</h2>
          <p className="text-neutral-400 mt-1">Manage broadband subscribers and their statuses.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          <Plus size={20} />
          <span>Add Customer</span>
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-neutral-800">
              <h3 className="text-xl font-bold text-white">Add New Customer</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">Full Name</label>
                <input 
                  type="text" required name="name" value={formData.name} onChange={handleInputChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Email</label>
                    <input 
                      type="email" required name="email" value={formData.email} onChange={handleInputChange}
                      className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Phone Number</label>
                    <input 
                      type="tel" required name="phone" value={formData.phone} onChange={handleInputChange}
                      className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                      placeholder="e.g. +1 234 567 890"
                    />
                  </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">Address</label>
                <input 
                  type="text" required name="address" value={formData.address} onChange={handleInputChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="123 Main St, City, Country"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">Select Plan</label>
                <select 
                  required name="planId" value={formData.planId} onChange={handleInputChange}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none"
                >
                  <option value="" disabled>Select a broadband plan</option>
                  {plans.map(plan => (
                      <option key={plan.id} value={plan.id}>
                          {plan.name} - ${plan.price}/mo
                      </option>
                  ))}
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-blue-500/20">
                  Add Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-800 text-neutral-400 text-sm uppercase tracking-wider">
              <th className="p-4 font-medium">ID</th>
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Contact</th>
              <th className="p-4 font-medium">Plan</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-neutral-800/50 transition-colors">
                <td className="p-4 text-neutral-400">#{c.id}</td>
                <td className="p-4 font-medium text-white">{c.name}</td>
                <td className="p-4 text-neutral-300">
                  <div className="text-sm">{c.email}</div>
                  <div className="text-xs text-neutral-500">{c.phone}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm font-medium text-blue-400">{c.plan?.name}</div>
                  <div className="text-xs text-neutral-500">${c.plan?.price}/mo</div>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    c.status === 'ACTIVE' 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                      : c.status === 'SUSPENDED'
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                      : 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/20'
                  }`}>
                    {c.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-sm text-neutral-400 hover:text-white transition-colors">Edit</button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-neutral-500">No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;
