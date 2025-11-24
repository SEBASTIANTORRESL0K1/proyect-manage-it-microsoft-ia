import React from 'react';
import { Plus } from 'lucide-react';

function PoliticasTable({ politicas, openModal, getEstadoIcon }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">Políticas de Seguridad IA</h2>
        <button
          onClick={() => openModal('politica')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Nueva Política</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Política</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Versión</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Propietario</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Aplicación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {politicas.map(politica => (
              <tr key={politica.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{politica.nombre}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{politica.version}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    {getEstadoIcon(politica.estado)}
                    <span className="text-sm">{politica.estado}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{politica.propietario}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    politica.aplicacion === 'Mandatoria' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {politica.aplicacion}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PoliticasTable;
