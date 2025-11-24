import React from 'react';
import { BarChart3, AlertTriangle, Shield, Lock, TrendingUp } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'riesgos', label: 'Riesgos', icon: AlertTriangle },
  { id: 'controles', label: 'Controles', icon: Shield },
  { id: 'politicas', label: 'Políticas', icon: Lock },
  { id: 'cumplimiento', label: 'Cumplimiento', icon: TrendingUp },
];

function Navigation({ activeTab, setActiveTab }) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-4 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Navigation;
