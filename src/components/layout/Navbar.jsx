import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, FileText, Settings, HelpCircle, Menu } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  const location = useLocation();

  return (
    <nav className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-slate-100 rounded-lg lg:hidden">
          <Menu size={20} />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-academic-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
          <span className="font-bold text-xl tracking-tight text-academic-900 hidden sm:inline-block">Maquetador Académico</span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <Link to="/editor" className={`text-sm font-medium transition-colors ${location.pathname === '/editor' ? 'text-academic-600' : 'text-slate-600 hover:text-academic-600'}`}>Editor</Link>
        <Link to="/converter" className={`text-sm font-medium transition-colors ${location.pathname === '/converter' ? 'text-academic-600' : 'text-slate-600 hover:text-academic-600'}`}>Conversor</Link>
        <Link to="/templates" className={`text-sm font-medium transition-colors ${location.pathname === '/templates' ? 'text-academic-600' : 'text-slate-600 hover:text-academic-600'}`}>Plantillas</Link>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 ml-2 overflow-hidden">
          <img src="https://ui-avatars.com/api/?name=User&background=627d98&color=fff" alt="Avatar" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
