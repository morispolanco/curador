import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  FileUp, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  Layout,
  Printer
} from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const features = [
    { 
      icon: Sparkles, 
      title: 'Corrección Inteligente', 
      desc: 'Ortografía, gramática y estilo académico mejorados por IA.',
      color: 'bg-blue-50 text-blue-600'
    },
    { 
      icon: Layout, 
      title: 'Maquetación Auto', 
      desc: 'Formato automático de títulos, capítulos y márgenes.',
      color: 'bg-purple-50 text-purple-600'
    },
    { 
      icon: FileUp, 
      title: 'Conversión Multi-formato', 
      desc: 'Convierte entre PDF, DOCX, EPUB, Markdown y más.',
      color: 'bg-indigo-50 text-indigo-600'
    },
    { 
      icon: BookOpen, 
      title: 'Citas y Referencias', 
      desc: 'Generación automática de citas en formato APA y MLA.',
      color: 'bg-emerald-50 text-emerald-600'
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-academic-900 tracking-tight">
            Tu Asistente <span className="text-academic-600">Académico</span> Inteligente
          </h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            Convierte, organiza, corrige y maqueta tus documentos profesionales con el poder de la IA.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link to="/editor" className="btn-primary px-8 py-3 text-lg font-semibold">
            <FileText size={20} /> Empezar a Escribir
          </Link>
          <Link to="/converter" className="btn-secondary px-8 py-3 text-lg font-semibold">
            <FileUp size={20} /> Convertir Archivos
          </Link>
        </motion.div>
      </section>

      {/* Quick Tools */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="card p-6 bg-white"
          >
            <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
              <feature.icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Main Action Card */}
      <section className="bg-academic-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row">
          <div className="p-8 lg:p-12 lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-academic-800 text-academic-300 text-xs font-bold uppercase tracking-wider">
              <Zap size={14} /> Nuevo: Gemini 3.1 Flash-Lite
            </div>
            <h2 className="text-3xl font-bold text-white">Maquetación Automática de Tesis y Artículos</h2>
            <p className="text-academic-200">
              Sube tu borrador y deja que nuestra IA detecte títulos, genere el índice, corrija la gramática y aplique los márgenes requeridos por tu universidad.
            </p>
            <ul className="space-y-3">
              {[
                'Formato APA/MLA automático',
                'Detección de capítulos y subcapítulos',
                'Mejora de coherencia y claridad',
                'Exportación lista para imprimir'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-academic-100">
                  <CheckCircle2 className="text-emerald-400" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/editor" className="inline-flex items-center gap-2 text-white font-bold hover:gap-4 transition-all">
              Probar ahora <ArrowRight size={20} />
            </Link>
          </div>
          <div className="lg:w-1/2 bg-academic-800 flex items-center justify-center p-8">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform rotate-3">
              <div className="w-full h-4 bg-slate-100 rounded mb-4"></div>
              <div className="w-3/4 h-4 bg-slate-100 rounded mb-8"></div>
              <div className="space-y-3">
                <div className="w-full h-2 bg-slate-50 rounded"></div>
                <div className="w-full h-2 bg-slate-50 rounded"></div>
                <div className="w-5/6 h-2 bg-slate-50 rounded"></div>
                <div className="w-full h-2 bg-slate-50 rounded"></div>
                <div className="w-4/5 h-2 bg-slate-50 rounded"></div>
              </div>
              <div className="mt-8 flex justify-end">
                <div className="w-12 h-12 bg-academic-100 rounded-full flex items-center justify-center text-academic-600">
                  <Printer size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monetization / Rewarded Ad Placeholder */}
      <section className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-3xl mx-auto">
        <h3 className="text-xl font-bold text-slate-900 mb-2">¿Necesitas exportar en EPUB o DOCX premium?</h3>
        <p className="text-slate-600 mb-6">Usa nuestras funciones avanzadas de IA o exporta en formatos profesionales viendo un corto anuncio.</p>
        <div className="flex justify-center gap-4">
          <button className="btn-primary">Ver Anuncio Recompensado</button>
          <button className="btn-secondary">Suscripción Pro</button>
        </div>
      </section>
    </div>
  );
};

export default Home;
