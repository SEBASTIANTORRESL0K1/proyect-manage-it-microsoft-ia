import React, { useState } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

import Header from './Header';
import Navigation from './Navigation';
import Dashboard from './Dashboard';
import RiesgosTable from './RiesgosTable';
import ControlesGrid from './ControlesGrid';
import PoliticasTable from './PoliticasTable';
import CumplimientoGrid from './CumplimientoGrid';
import Modal from './Modal';

// This component holds the entire application UI after a user is logged in.
function MainLayout({ handleLogout }) {
  // State for UI
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  // Data state (in a real app, this might come from an API)
  const [controles, setControles] = useState([
    { id: 1, nombre: 'Encriptación de modelos IA', categoria: 'Protección', estado: 'Activo', severidad: 'Crítico', responsable: 'CTO', evidencia: 'AES-256 implementado' },
    { id: 2, nombre: 'Auditoría de acceso a datos sensibles', categoria: 'Monitoreo', estado: 'Activo', severidad: 'Crítico', responsable: 'CDO', evidencia: 'Logs centralizados' },
    { id: 3, nombre: 'Validación de entrada de modelos', categoria: 'Detección', estado: 'Activo', severidad: 'Alto', responsable: 'Director de Producto', evidencia: 'Sistema de sanitización' },
    { id: 4, nombre: 'MFA en acceso a repositorios', categoria: 'Acceso', estado: 'Activo', severidad: 'Crítico', responsable: 'CSO', evidencia: 'Azure AD configurado' },
    { id: 5, nombre: 'DPIA - Evaluación de Privacidad', categoria: 'Cumplimiento', estado: 'En Revisión', severidad: 'Alto', responsable: 'Compliance', evidencia: 'Documento en progreso' },
  ]);

  const [riesgos, setRiesgos] = useState([
    { id: 1, nombre: 'Divergencia estratégica o conflicto de intereses', tipo: 'Reputacional', probabilidad: 2, impacto: 4, severidad: 'Alto', estado: 'Activo', tratamiento: 'Comité de Gobernanza de IA', responsable: 'CSO' },
    { id: 2, nombre: 'Abusos e inercia tecnológica acelerada', tipo: 'Operacional', probabilidad: 3, impacto: 5, severidad: 'Crítico', estado: 'Activo', tratamiento: 'XAI + Human-in-the-loop', responsable: 'CAIO' },
    { id: 3, nombre: 'Fallas de seguridad en modelos IA', tipo: 'Cibernético', probabilidad: 2, impacto: 5, severidad: 'Crítico', estado: 'Activo', tratamiento: 'Validación adversarial', responsable: 'Director de Seguridad' },
    { id: 4, nombre: 'Exposición de datos de entrenamiento', tipo: 'Privacidad', probabilidad: 3, impacto: 4, severidad: 'Alto', estado: 'En Revisión', tratamiento: 'Pseudonimización + Cifrado', responsable: 'CDO' },
    { id: 5, nombre: 'Inercia organizacional y resistencia al cambio', tipo: 'Organizacional', probabilidad: 3, impacto: 3, severidad: 'Medio', estado: 'Activo', tratamiento: 'Programa de cambio cultural', responsable: 'RRHH' },
  ]);

  const [politicas, setPoliticas] = useState([
    { id: 1, nombre: 'Política de Protección de Datos IA', version: '2.0', estado: 'Vigente', fecha: '14/10/2025', propietario: 'CDO', aplicacion: 'Mandatoria' },
    { id: 2, nombre: 'Estándar de Seguridad en Modelos ML', version: '1.5', estado: 'Vigente', fecha: '10/10/2025', propietario: 'CTO', aplicacion: 'Mandatoria' },
    { id: 3, nombre: 'Directriz de Ética en IA', version: '1.0', estado: 'En Revisión', fecha: '01/10/2025', propietario: 'CAIO', aplicacion: 'Recomendada' },
    { id: 4, nombre: 'Procedimiento de Auditoría de Seguridad IA', version: '1.2', estado: 'Vigente', fecha: '15/09/2025', propietario: 'CSO', aplicacion: 'Mandatoria' },
  ]);

  const [normativas, setNormativas] = useState([
    { id: 1, nombre: 'GDPR - Protección de Datos', status: 'Compliant', porcentaje: 95, responsable: 'Legal + CDO' },
    { id: 2, nombre: 'EU AI Act', status: 'En Progreso', porcentaje: 75, responsable: 'CAIO + Legal' },
    { id: 3, nombre: 'ISO 27001 - Seguridad Info', status: 'Compliant', porcentaje: 90, responsable: 'CSO' },
    { id: 4, nombre: 'NIST AI Risk Framework', status: 'En Progreso', porcentaje: 80, responsable: 'CTO + CSO' },
  ]);

  // Helper functions
  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const getSeveridadColor = (severidad) => {
    switch (severidad) {
      case 'Crítico': return 'bg-red-100 text-red-800';
      case 'Alto': return 'bg-orange-100 text-orange-800';
      case 'Medio': return 'bg-yellow-100 text-yellow-800';
      case 'Bajo': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstadoIcon = (estado) => {
    if (estado === 'Activo' || estado === 'Vigente' || estado === 'Compliant') {
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    }
    return <AlertCircle className="w-4 h-4 text-orange-600" />;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard riesgos={riesgos} controles={controles} normativas={normativas} politicas={politicas} getSeveridadColor={getSeveridadColor} />;
      case 'riesgos':
        return <RiesgosTable riesgos={riesgos} openModal={openModal} getSeveridadColor={getSeveridadColor} />;
      case 'controles':
        return <ControlesGrid controles={controles} openModal={openModal} getEstadoIcon={getEstadoIcon} getSeveridadColor={getSeveridadColor} />;
      case 'politicas':
        return <PoliticasTable politicas={politicas} openModal={openModal} getEstadoIcon={getEstadoIcon} />;
      case 'cumplimiento':
        return <CumplimientoGrid normativas={normativas} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <Header handleLogout={handleLogout} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>
      <Modal showModal={showModal} closeModal={closeModal} modalType={modalType} />
    </div>
  );
}

export default MainLayout;
