
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Listings } from './components/Listings';
import { Leads } from './components/Leads';
import { AIInsights } from './components/AIInsights';
import { SalesTracker } from './components/SalesTracker';
import { MOCK_PROPERTIES, MOCK_LEADS, MOCK_SALES } from './constants';
import { Property, Lead, Sale } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'listings' | 'leads' | 'sales' | 'ai'>('dashboard');
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [sales, setSales] = useState<Sale[]>(MOCK_SALES);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard properties={properties} leads={leads} sales={sales} />;
      case 'listings':
        return <Listings properties={properties} />;
      case 'leads':
        return <Leads leads={leads} properties={properties} />;
      case 'sales':
        return <SalesTracker sales={sales} properties={properties} />;
      case 'ai':
        return <AIInsights properties={properties} leads={leads} />;
      default:
        return <Dashboard properties={properties} leads={leads} sales={sales} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
