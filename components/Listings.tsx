
import React from 'react';
import { Property, PropertyStatus } from '../types';

interface ListingsProps {
  properties: Property[];
}

export const Listings: React.FC<ListingsProps> = ({ properties }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
          <button className="px-4 py-2 text-sm font-medium bg-white rounded-lg shadow-sm">All Listings</button>
          <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">Residential</button>
          <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">Commercial</button>
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Search address or title..." 
            className="px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {properties.map(property => (
          <div key={property.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="relative h-56 overflow-hidden">
              <img 
                src={property.imageUrl} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg ${
                  property.status === PropertyStatus.AVAILABLE ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {property.status}
                </span>
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg font-bold text-slate-900">
                ${property.price.toLocaleString()}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                {property.title}
              </h3>
              <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                📍 {property.address}
              </p>
              <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-50 text-slate-600">
                <div className="text-center">
                  <p className="text-xs text-slate-400 font-medium">Beds</p>
                  <p className="font-bold">{property.bedrooms}</p>
                </div>
                <div className="text-center border-x border-slate-50">
                  <p className="text-xs text-slate-400 font-medium">Baths</p>
                  <p className="font-bold">{property.bathrooms}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400 font-medium">Sqft</p>
                  <p className="font-bold">{property.sqft}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 py-2 text-sm font-semibold text-slate-700 bg-slate-50 rounded-lg hover:bg-slate-100">
                  Details
                </button>
                <button className="px-3 py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
