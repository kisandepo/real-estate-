
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Property, Lead, Sale } from '../types';
import { getSalesAdvice } from '../services/geminiService';

interface DashboardProps {
  properties: Property[];
  leads: Lead[];
  sales: Sale[];
}

const data = [
  { name: 'Week 1', sales: 4000, leads: 24 },
  { name: 'Week 2', sales: 3000, leads: 13 },
  { name: 'Week 3', sales: 2000, leads: 98 },
  { name: 'Week 4', sales: 2780, leads: 39 },
  { name: 'Week 5', sales: 1890, leads: 48 },
  { name: 'Week 6', sales: 2390, leads: 38 },
  { name: 'Week 7', sales: 3490, leads: 43 },
];

export const Dashboard: React.FC<DashboardProps> = ({ properties, leads, sales }) => {
  const [aiAdvice, setAiAdvice] = useState<string>('Loading AI coaching...');

  useEffect(() => {
    const fetchAdvice = async () => {
      const advice = await getSalesAdvice(leads.length, sales.length);
      setAiAdvice(advice || '');
    };
    fetchAdvice();
  }, [leads.length, sales.length]);

  const totalSalesVolume = sales.reduce((sum, s) => sum + s.salePrice, 0);
  const totalCommission = sales.reduce((sum, s) => sum + s.commission, 0);

  const StatCard = ({ title, value, sub, icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
        {sub && <p className="text-xs text-emerald-600 mt-1 font-medium">{sub}</p>}
      </div>
      <div className={`p-3 rounded-xl ${color} text-xl`}>
        {icon}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Motivational Banner */}
      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden flex items-center justify-between">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-indigo-500/30 text-indigo-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            Coach Gemini
          </span>
          <h2 className="text-3xl font-bold mt-4 mb-2 italic">"{aiAdvice}"</h2>
          <p className="text-indigo-200/80">Automated performance insight based on your current lead pipeline.</p>
        </div>
        <div className="hidden lg:block text-8xl opacity-10 absolute -right-4 -bottom-4 select-none">✨</div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Listings" value={properties.length} sub="+2 this week" icon="🏠" color="bg-blue-50" />
        <StatCard title="Total Leads" value={leads.length} sub="12.5% conversion" icon="👥" color="bg-purple-50" />
        <StatCard title="Sales Volume" value={`$${(totalSalesVolume / 1000000).toFixed(1)}M`} sub="Monthly goal: 80%" icon="💰" color="bg-emerald-50" />
        <StatCard title="Commission" value={`$${totalCommission.toLocaleString()}`} sub="Paid out" icon="🥂" color="bg-amber-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-bold text-slate-800">Revenue and Lead Trends</h4>
            <select className="text-sm bg-slate-50 border-none rounded-lg p-2 font-medium">
              <option>Last 7 Weeks</option>
              <option>Last 3 Months</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-6">Pipeline Velocity</h4>
          <div className="space-y-6">
            {leads.map(lead => (
              <div key={lead.id} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 uppercase">
                  {lead.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{lead.name}</p>
                  <p className="text-xs text-slate-500">Interested in #{lead.interest}</p>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  lead.status === 'Negotiating' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors">
            View All Leads
          </button>
        </div>
      </div>
    </div>
  );
};
