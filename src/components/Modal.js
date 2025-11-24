import React from 'react';

function Modal({ showModal, closeModal, modalType }) {
  if (!showModal) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {modalType === 'riesgo' && 'Registrar Nuevo Riesgo'}
            {modalType === 'control' && 'Crear Nuevo Control'}
            {modalType === 'politica' && 'Crear Nueva Política'}
          </h3>
        </div>
        <div className="px-6 py-4">
          <p className="text-gray-600 text-sm">Funcionalidad de formulario en desarrollo...</p>
        </div>
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={closeModal}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={closeModal}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
