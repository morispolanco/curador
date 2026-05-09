import React, { useState } from 'react';
import { Play, Loader2 } from 'lucide-react';

const RewardedAd = ({ onComplete, featureName }) => {
  const [loading, setLoading] = useState(false);

  const handleWatchAd = () => {
    setLoading(true);
    // Simulating an ad playback
    setTimeout(() => {
      setLoading(false);
      onComplete();
    }, 3000);
  };

  return (
    <div className="p-6 bg-academic-50 rounded-xl border-2 border-dashed border-academic-200 text-center">
      <h3 className="font-semibold text-academic-800 mb-2">Desbloquear {featureName}</h3>
      <p className="text-sm text-slate-600 mb-4">Mira un video corto para acceder a esta función premium de forma gratuita.</p>
      <button 
        onClick={handleWatchAd}
        disabled={loading}
        className="btn-primary w-full"
      >
        {loading ? (
          <><Loader2 className="animate-spin" size={18} /> Procesando...</>
        ) : (
          <><Play size={18} /> Ver Anuncio y Desbloquear</>
        )}
      </button>
    </div>
  );
};

export default RewardedAd;
