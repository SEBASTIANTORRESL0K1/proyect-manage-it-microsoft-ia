import React from 'react';
import { AlertTriangle, Shield, TrendingUp, Lock } from 'lucide-react';

function Dashboard({ riesgos, controles, normativas, politicas, getSeveridadColor }) {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-medium">Riesgos Identificados</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{riesgos.length}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-xs text-gray-500 mt-3">{riesgos.filter(r => r.severidad === 'Crítico').length} críticos</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-medium">Controles Activos</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{controles.filter(c => c.estado === 'Activo').length}/{controles.length}</p>
            </div>
            <Shield className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-xs text-gray-500 mt-3">Cobertura: 83%</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-600">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-medium">Normativas</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{normativas.filter(n => n.status === 'Compliant').length}/{normativas.length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
          <p className="text-xs text-gray-500 mt-3">Cumplimiento: 88%</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-medium">Políticas Vigentes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{politicas.filter(p => p.estado === 'Vigente').length}/{politicas.length}</p>
            </div>
            <Lock className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-xs text-gray-500 mt-3">Actualizadas</p>
        </div>
      </div>

      {/* Resumen de Riesgos Críticos */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <span>Riesgos Críticos Activos</span>
        </h2>
        <div className="space-y-3">
          {riesgos.filter(r => r.severidad === 'Crítico').map(riesgo => (
            <div key={riesgo.id} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-900">{riesgo.nombre}</p>
                <p className="text-sm text-gray-600">Tratamiento: {riesgo.tratamiento}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeveridadColor(riesgo.severidad)}`}>
                {riesgo.severidad}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
