import React from 'react';

function CumplimientoGrid({ normativas }) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900">Marco Normativo y Cumplimiento</h2>

      <div className="grid grid-cols-1 gap-4">
        {normativas.map(norma => (
          <div key={norma.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">{norma.nombre}</h3>
                <p className="text-sm text-gray-600 mt-1">Responsable: {norma.responsable}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                norma.status === 'Compliant' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-orange-100 text-orange-800'
              }`}>
                {norma.status}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${
                  norma.porcentaje >= 90 ? 'bg-green-600' : 'bg-orange-600'
                }`}
                style={{ width: `${norma.porcentaje}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2 text-right">{norma.porcentaje}% completado</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CumplimientoGrid;
