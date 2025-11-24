import React from 'react';
import { Plus } from 'lucide-react';

function ControlesGrid({ controles, openModal, getEstadoIcon, getSeveridadColor }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">Controles de Seguridad</h2>
        <button
          onClick={() => openModal('control')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Control</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {controles.map(control => (
          <div key={control.id} className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">{control.nombre}</h3>
                <p className="text-xs text-gray-500 mt-1">{control.categoria}</p>
              </div>
              {getEstadoIcon(control.estado)}
            </div>
            <div className="space-y-2 text-sm">
              <p><span className="font-medium text-gray-700">Responsable:</span> {control.responsable}</p>
              <p><span className="font-medium text-gray-700">Evidencia:</span> {control.evidencia}</p>
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium mt-3 ${getSeveridadColor(control.severidad)}`}>
                {control.severidad}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ControlesGrid;
