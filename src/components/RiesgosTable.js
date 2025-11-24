import React from 'react';
import { Plus } from 'lucide-react';

function RiesgosTable({ riesgos, openModal, getSeveridadColor }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">Gestión de Riesgos - División IA</h2>
        <button
          onClick={() => openModal('riesgo')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Riesgo</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Riesgo</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Prob. × Impact</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Severidad</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Tratamiento</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Responsable</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {riesgos.map(riesgo => (
              <tr key={riesgo.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{riesgo.nombre}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs">{riesgo.tipo}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{riesgo.probabilidad} × {riesgo.impacto} = {riesgo.probabilidad * riesgo.impacto}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeveridadColor(riesgo.severidad)}`}>
                    {riesgo.severidad}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{riesgo.tratamiento}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{riesgo.responsable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RiesgosTable;
