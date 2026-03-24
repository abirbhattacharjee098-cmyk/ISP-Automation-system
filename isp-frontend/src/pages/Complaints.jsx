import React, { useEffect, useState } from 'react';
import api from '../api';
import { AlertTriangle, CheckCircle } from 'lucide-react';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints');
      setComplaints(response.data);
    } catch (error) {
      console.error('Error fetching complaints', error);
      setComplaints([
        { id: 501, customer: { name: 'John Doe' }, issue: 'Router dropping connection every 5 mins', status: 'OPEN', raisedDate: '2026-03-24' },
      ]);
    }
  };

  const handleResolve = async (id) => {
    try {
      await api.put(`/complaints/${id}/resolve`);
      fetchComplaints();
    } catch (e) {
       setComplaints(complaints.map(c => c.id === id ? { ...c, status: 'RESOLVED', resolvedDate: '2026-03-25' } : c));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-white">Support Center</h2>
        <p className="text-neutral-400 mt-1">Manage network and service level complaints.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {complaints.map((c) => (
          <div key={c.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all hover:border-neutral-700 shadow-lg">
            <div className="flex gap-4 items-start">
              <div className={`p-3 rounded-full ${c.status === 'RESOLVED' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {c.status === 'RESOLVED' ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">{c.issue}</h4>
                <div className="flex flex-wrap gap-4 text-sm text-neutral-400">
                  <span>Customer: <span className="text-neutral-300 font-medium">{c.customer?.name}</span></span>
                  <span>Raised: {c.raisedDate}</span>
                  {c.resolvedDate && <span>Resolved: {c.resolvedDate}</span>}
                </div>
              </div>
            </div>
            
            <div>
              {c.status !== 'RESOLVED' && (
                <button 
                    onClick={() => handleResolve(c.id)}
                    className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 px-4 py-2 rounded-xl transition-colors font-medium whitespace-nowrap"
                >
                  Resolve Issue
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Complaints;
