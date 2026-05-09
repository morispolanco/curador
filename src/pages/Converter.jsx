import React, { useState } from 'react';
import { 
  FileUp, 
  ArrowRight, 
  FileText, 
  FileCode, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Book
} from 'lucide-react';
import InterstitialAd from '../components/ads/InterstitialAd';

const Converter = () => {
  const [file, setFile] = useState(null);
  const [targetFormat, setTargetFormat] = useState('pdf');
  const [status, setStatus] = useState('idle'); // idle, uploading, converting, completed
  const [showInterstitial, setShowInterstitial] = useState(false);

  const formats = [
    { id: 'pdf', label: 'PDF', icon: FileText, color: 'text-red-500' },
    { id: 'docx', label: 'DOCX', icon: FileText, color: 'text-blue-500' },
    { id: 'epub', label: 'EPUB', icon: Book, color: 'text-emerald-500' },
    { id: 'md', label: 'Markdown', icon: FileCode, color: 'text-slate-700' },
  ];

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus('idle');
    }
  };

  const handleConvert = () => {
    if (!file) return;
    
    setStatus('converting');
    
    // Simulating conversion process
    setTimeout(() => {
      setStatus('completed');
      setShowInterstitial(true);
    }, 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <InterstitialAd isOpen={showInterstitial} onClose={() => setShowInterstitial(false)} />

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-academic-900">Conversor de Archivos Académicos</h1>
        <p className="text-slate-600">Transforma tus documentos entre los formatos más utilizados en el ámbito profesional.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="card p-8 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 hover:border-academic-400 transition-colors cursor-pointer group" onClick={() => document.getElementById('fileInput').click()}>
          <input 
            type="file" 
            id="fileInput" 
            className="hidden" 
            onChange={handleFileChange}
            accept=".txt,.md,.docx,.html"
          />
          <div className="w-16 h-16 bg-academic-50 text-academic-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileUp size={32} />
          </div>
          <p className="font-bold text-slate-800">{file ? file.name : 'Haz clic para subir un archivo'}</p>
          <p className="text-sm text-slate-500 mt-2">TXT, MD, DOCX o HTML (Máx. 10MB)</p>
          {file && (
            <button className="mt-4 text-xs text-academic-600 underline" onClick={(e) => { e.stopPropagation(); setFile(null); }}>Eliminar archivo</button>
          )}
        </div>

        {/* Configuration Area */}
        <div className="card p-8 space-y-6">
          <h3 className="font-bold text-slate-900">Formato de Salida</h3>
          <div className="grid grid-cols-2 gap-3">
            {formats.map((format) => (
              <button
                key={format.id}
                onClick={() => setTargetFormat(format.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                  targetFormat === format.id 
                    ? 'border-academic-600 bg-academic-50' 
                    : 'border-slate-100 hover:border-slate-200 bg-white'
                }`}
              >
                <format.icon size={20} className={format.color} />
                <span className={`font-medium ${targetFormat === format.id ? 'text-academic-700' : 'text-slate-600'}`}>{format.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={handleConvert}
            disabled={!file || status === 'converting' || status === 'completed'}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
              !file || status === 'converting' || status === 'completed'
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-academic-600 text-white hover:bg-academic-700 shadow-lg hover:shadow-xl active:scale-[0.98]'
            }`}
          >
            {status === 'converting' ? (
              <><Loader2 className="animate-spin" /> Convirtiendo...</>
            ) : status === 'completed' ? (
              <><CheckCircle2 /> ¡Listo!</>
            ) : (
              <>Convertir Ahora <ArrowRight size={18} /></>
            )}
          </button>
        </div>
      </div>

      {status === 'completed' && (
        <div className="card p-6 bg-emerald-50 border-emerald-100 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-sm">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="font-bold text-emerald-900">¡Conversión Exitosa!</p>
                <p className="text-sm text-emerald-700">Tu archivo ha sido convertido a .{targetFormat}</p>
              </div>
            </div>
            <button className="btn-primary bg-emerald-600 hover:bg-emerald-700">
              <Download size={18} /> Descargar Archivo
            </button>
          </div>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 flex gap-4">
        <div className="text-academic-600 shrink-0">
          <AlertCircle size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">Nota sobre la conversión</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            La conversión utiliza IA para mantener la estructura y los estilos académicos. Si el documento es muy extenso, el proceso puede tardar unos segundos más. Los usuarios gratuitos pueden ver un anuncio antes de la descarga final.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Converter;
