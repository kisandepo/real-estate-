
import React from 'react';
import { Lead, Property, LeadStatus } from '../types';

interface LeadsProps {
  leads: Lead[];
  properties: Property[];
}

export const Leads: React.FC<LeadsProps> = ({ leads, properties }) => {
  const getPropertyTitle = (id: string) => properties.find(p => p.id === id)?.title || 'Unknown Property';

  const statusColors: Record<LeadStatus, string> = {
    [LeadStatus.NEW]: 'bg-blue-100 text-blue-600',
    [LeadStatus.CONTACTED]: 'bg-purple-100 text-purple-600',
    [LeadStatus.NEGOTIATING]: 'bg-amber-100 text-amber-600',
    [LeadStatus.CLOSED]: 'bg-emerald-100 text-emerald-600',
    [LeadStatus.LOST]: 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-900">Pipeline Management</h3>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700">
          + Add Lead
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-8 py-4">Client</th>
              <th className="px-8 py-4">Interest</th>
              <th className="px-8 py-4">Budget</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-6">
                  <p className="font-bold text-slate-900">{lead.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{lead.email}</p>
                </td>
                <td className="px-8 py-6">
                  <p className="text-sm font-medium text-slate-700">{getPropertyTitle(lead.interest)}</p>
                </td>
                <td className="px-8 py-6">
                  <p className="text-sm font-bold text-slate-900">${lead.budget.toLocaleString()}</p>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[lead.status]}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Edit Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
