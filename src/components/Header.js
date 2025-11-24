import React from 'react';
import { Shield, LogOut, User } from 'lucide-react';

function Header({ handleLogout }) {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 app-header-title">SGSI Microsoft AI</h1>
              <p className="text-sm text-gray-500 app-header-subtitle">Sistema de Gestión de Seguridad de la Información</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-800 user-welcome-text">
                  Bienvenido, {currentUser ? currentUser.username : 'Invitado'}
                </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
