import React, { useEffect, useState } from 'react';
import api from '../api';
import { DollarSign, FileText, Activity, Zap } from 'lucide-react';

const Bills = () => {
  const [bills, setBills] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const response = await api.get('/bills');
      setBills(response.data);
    } catch (error) {
      console.error('Error fetching bills', error);
      setBills([]);
    }
  };

  const handlePay = async (billId) => {
    try {
      await api.post(`/bills/${billId}/pay`);
      fetchBills(); // Refresh automatically
    } catch (error) {
       console.error("Payment failed", error);
       alert("Failed to process payment");
    }
  };

  const forceGenerate = async () => {
      setIsGenerating(true);
      try {
          await api.post('/bills/generate');
          fetchBills();
      } catch (error) {
          console.error("Failed to generate bills", error);
          alert("Could not generate bills");
      }
      setIsGenerating(false);
  }

  const totalCollected = bills.filter(b => b.status === 'PAID').reduce((acc, b) => acc + b.amount, 0);
  const totalUnpaid = bills.filter(b => b.status === 'UNPAID').reduce((acc, b) => acc + b.amount, 0);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Billing & Payments</h2>
          <p className="text-neutral-400 mt-1">Review auto-generated bills and collect payments.</p>
        </div>
        <button 
            onClick={forceGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
        >
            <Zap size={20} className={isGenerating ? "animate-spin" : ""} />
            <span>{isGenerating ? "Generating..." : "Force Run Billing"}</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-lg flex items-center justify-between">
              <div>
                  <p className="text-neutral-400 font-medium mb-1">Total Collected</p>
                  <h3 className="text-3xl font-bold text-white">${totalCollected.toFixed(2)}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
                  <DollarSign size={24} />
              </div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-lg flex items-center justify-between">
              <div>
                  <p className="text-neutral-400 font-medium mb-1">Pending Unpaid</p>
                  <h3 className="text-3xl font-bold text-white">${totalUnpaid.toFixed(2)}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                  <Activity size={24} />
              </div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-lg flex items-center justify-between">
              <div>
                  <p className="text-neutral-400 font-medium mb-1">Total Invoices</p>
                  <h3 className="text-3xl font-bold text-white">{bills.length}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <FileText size={24} />
              </div>
          </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-lg min-h-[400px]">
        {bills.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <div className="w-20 h-20 bg-neutral-800 rounded-full flex items-center justify-center mb-4">
                    <FileText size={40} className="text-neutral-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No Bills Generated Yet</h3>
                <p className="text-neutral-400 max-w-sm mx-auto mb-6">
                    Bills are generated automatically by the background system. Click the button above to manually run a billing cycle for testing.
                </p>
            </div>
        ) : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-neutral-800 text-neutral-400 text-sm uppercase tracking-wider">
              <th className="p-4 font-medium">Invoice #</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Amount</th>
              <th className="p-4 font-medium">Dates</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {bills.map((b) => (
              <tr key={b.id} className="hover:bg-neutral-800/50 transition-colors">
                <td className="p-4 text-neutral-400 font-mono">INV-{b.id}</td>
                <td className="p-4 font-medium text-white">{b.customer?.name}</td>
                <td className="p-4 font-bold text-white">${b.amount}</td>
                <td className="p-4 text-neutral-300">
                  <div className="text-sm">Due: {b.dueDate}</div>
                  <div className="text-xs text-neutral-500">Gen: {b.generatedDate}</div>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    b.status === 'PAID' 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                      : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {b.status !== 'PAID' && (
                    <button 
                        onClick={() => handlePay(b.id)}
                        className="text-sm bg-neutral-200 text-neutral-900 font-bold px-4 py-1.5 rounded-lg hover:bg-white transition-colors cursor-pointer"
                    >
                        Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
};

export default Bills;
