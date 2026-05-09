import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const InterstitialAd = ({ isOpen, onClose }) => {
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (!isOpen) return;
    
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, timeLeft]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden relative">
        <div className="p-8 text-center">
          <div className="w-full h-64 bg-slate-100 rounded-lg flex items-center justify-center mb-6 border border-slate-200">
            <span className="text-slate-400 font-medium italic">Anuncio Publicitario</span>
          </div>
          <h2 className="text-xl font-bold mb-2">Gracias por usar Maquetador Académico</h2>
          <p className="text-slate-600 mb-6">Tu documento está siendo procesado. El anuncio se cerrará automáticamente.</p>
          
          <button 
            onClick={onClose}
            disabled={timeLeft > 0}
            className={`w-full py-3 rounded-xl font-semibold transition-all ${
              timeLeft > 0 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-academic-600 text-white hover:bg-academic-700'
            }`}
          >
            {timeLeft > 0 ? `Cerrar en ${timeLeft}s` : 'Continuar'}
          </button>
        </div>
        
        {timeLeft === 0 && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
          >
            <X size={24} />
          </button>
        )}
      </div>
    </div>
  );
};

export default InterstitialAd;
