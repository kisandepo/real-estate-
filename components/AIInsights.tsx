
import React, { useState } from 'react';
import { Property, Lead } from '../types';
import { analyzePropertyMarket } from '../services/geminiService';

interface AIInsightsProps {
  properties: Property[];
  leads: Lead[];
}

export const AIInsights: React.FC<AIInsightsProps> = ({ properties, leads }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!selectedPropertyId) return;
    setLoading(true);
    const property = properties.find(p => p.id === selectedPropertyId);
    if (property) {
      const result = await analyzePropertyMarket(property.title, property.price, property.address);
      setAnalysis(result);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-3xl p-10 text-white">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Market Intel Pro</h2>
          <p className="text-indigo-100 mb-8 leading-relaxed">
            Harness the power of Google Gemini AI to analyze your listings. Get instant marketing blurbs, 
            risk assessments, and target demographic data tailored to each property.
          </p>
          <div className="flex gap-4">
            <select 
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 appearance-none"
            >
              <option value="" className="text-slate-900">Select a property to analyze...</option>
              {properties.map(p => (
                <option key={p.id} value={p.id} className="text-slate-900">{p.title}</option>
              ))}
            </select>
            <button 
              onClick={handleAnalyze}
              disabled={loading || !selectedPropertyId}
              className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:translate-y-0"
            >
              {loading ? 'Analyzing...' : 'Generate AI Report'}
            </button>
          </div>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">📝</span> Marketing Copy Points
            </h3>
            <ul className="space-y-4">
              {analysis.sellingPoints.map((point: string, i: number) => (
                <li key={i} className="flex gap-4 items-start">
                  <div className="min-w-[24px] h-6 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-full text-xs font-bold mt-0.5">
                    {i+1}
                  </div>
                  <p className="text-slate-600 leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">🎯</span> Target Demographic
              </h3>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl italic">
                "{analysis.targetDemographic}"
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">⚡</span> Strategy & Risk
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-medium text-slate-500">Market Risk:</span>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  analysis.riskLevel === 'Low' ? 'bg-emerald-100 text-emerald-600' : 
                  analysis.riskLevel === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'
                }`}>
                  {analysis.riskLevel}
                </span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed border-t pt-4">
                {analysis.marketStrategy}
              </p>
            </div>
          </div>
        </div>
      )}

      {!analysis && !loading && (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <p className="text-slate-400 text-lg font-medium">Select a property above to see AI insights</p>
        </div>
      )}
    </div>
  );
};
