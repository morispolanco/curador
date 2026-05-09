import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  FileEdit, 
  FileUp, 
  BookMarked, 
  History, 
  ShieldCheck, 
  Sparkles,
  Layout
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { icon: Home, label: 'Inicio', path: '/' },
    { icon: FileEdit, label: 'Editor Inteligente', path: '/editor' },
    { icon: FileUp, label: 'Conversión', path: '/converter' },
    { icon: Sparkles, label: 'IA Académica', path: '/ai-tools' },
    { icon: BookMarked, label: 'Referencias', path: '/citations' },
    { icon: Layout, label: 'Maquetación', path: '/layout' },
    { icon: History, label: 'Documentos', path: '/documents' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transition-transform lg:translate-x-0 lg:static lg:block ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="h-full px-3 py-4 overflow-y-auto flex flex-col">
        <ul className="space-y-2 font-medium flex-1 pt-16 lg:pt-4">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path}
                className={({ isActive }) => `flex items-center p-3 rounded-lg group transition-all duration-200 ${isActive ? 'bg-academic-50 text-academic-700 shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-academic-600'}`}
              >
                <item.icon className={`w-5 h-5 transition duration-75 ${({ isActive }) => isActive ? 'text-academic-700' : 'text-slate-400 group-hover:text-academic-600'}`} />
                <span className="ml-3">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="p-4 mt-6 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="text-academic-600" size={18} />
            <span className="text-sm font-bold text-slate-800">Versión Pro</span>
          </div>
          <p className="text-xs text-slate-500 mb-3">Accede a todas las funciones sin anuncios y exportación ilimitada.</p>
          <button className="w-full py-2 text-xs font-bold text-white bg-academic-600 rounded-lg hover:bg-academic-700 transition-colors">Actualizar Ahora</button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
