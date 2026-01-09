
import React from 'react';
import { Sale, Property } from '../types';

interface SalesTrackerProps {
  sales: Sale[];
  properties: Property[];
}

export const SalesTracker: React.FC<SalesTrackerProps> = ({ sales, properties }) => {
  const getProperty = (id: string) => properties.find(p => p.id === id);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sales.map(sale => {
          const property = getProperty(sale.propertyId);
          return (
            <div key={sale.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex gap-6">
              <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                <img src={property?.imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-lg text-slate-900">{property?.title || 'Sold Property'}</h4>
                  <span className="text-xs font-medium text-slate-400">{sale.date}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Sale Price</p>
                    <p className="text-xl font-bold text-slate-900">${sale.salePrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Commission</p>
                    <p className="text-xl font-bold text-emerald-600">${sale.commission.toLocaleString()}</p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span className="bg-slate-100 px-3 py-1 rounded-full">Transaction Verified</span>
                  <button className="text-indigo-600 hover:underline">Download Contract PDF</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-3xl p-10 text-white flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-2">Quarterly Projection</h3>
          <p className="text-slate-400 max-w-md">Based on your current sales velocity, you are on track to exceed your goal by $12,500.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-1">Projected Earnings</p>
          <p className="text-5xl font-bold text-indigo-400">$184,200</p>
        </div>
      </div>
    </div>
  );
};
