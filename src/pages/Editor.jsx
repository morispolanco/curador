import React, { useState, useRef, useEffect } from 'react';
import { 
  Save, 
  Sparkles, 
  List, 
  BookMarked, 
  Download, 
  Maximize2, 
  Minimize2,
  Settings,
  Type,
  AlignLeft,
  ChevronDown,
  Loader2,
  Wand2,
  ClipboardCheck,
  FileText
} from 'lucide-react';
import aiService from '../services/aiService';
import { jsPDF } from 'jspdf';
import InterstitialAd from '../components/ads/InterstitialAd';
import RewardedAd from '../components/ads/RewardedAd';

const Editor = () => {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('Documento sin título');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [showRewarded, setShowRewarded] = useState(false);
  const [rewardAction, setRewardAction] = useState(null);
  const [toc, setToc] = useState([]);
  
  const editorRef = useRef(null);

  const handleCorrection = async () => {
    if (!content) return;
    setIsProcessing(true);
    try {
      const corrected = await aiService.correctText(content);
      setContent(corrected);
    } catch (error) {
      alert('Error al corregir el texto');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGenerateTOC = async () => {
    if (!content) return;
    setIsProcessing(true);
    try {
      const result = await aiService.generateTableOfContents(content);
      // Simple parsing of TOC
      const lines = result.split('\n').filter(line => line.trim().length > 0);
      setToc(lines);
    } catch (error) {
      alert('Error al generar el índice');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExportPDF = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const doc = new jsPDF();
      doc.setFont("merriweather", "normal");
      doc.setFontSize(18);
      doc.text(title, 20, 20);
      doc.setFontSize(12);
      const splitText = doc.splitTextToSize(content, 170);
      doc.text(splitText, 20, 30);
      doc.save(`${title}.pdf`);
      setIsProcessing(false);
      setShowInterstitial(true);
    }, 1500);
  };

  const triggerRewardedAction = (action) => {
    setRewardAction(() => action);
    setShowRewarded(true);
  };

  const handleRewardComplete = () => {
    setShowRewarded(false);
    if (rewardAction) rewardAction();
    setRewardAction(null);
  };

  return (
    <div className={`flex flex-col gap-6 ${isFullscreen ? 'fixed inset-0 z-[60] bg-slate-50 p-6' : ''}`}>
      <InterstitialAd isOpen={showInterstitial} onClose={() => setShowInterstitial(false)} />
      
      {/* Editor Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-academic-100 text-academic-700 rounded-lg">
            <FileText size={24} />
          </div>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold bg-transparent border-none focus:ring-0 text-slate-800 w-full"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="btn-secondary">
            <Save size={18} /> <span className="hidden sm:inline">Guardar</span>
          </button>
          <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>
          <button 
            onClick={handleExportPDF}
            className="btn-primary"
          >
            <Download size={18} /> <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Tools */}
        <div className="lg:col-span-3 space-y-6">
          <div className="card p-4">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Sparkles size={16} className="text-academic-600" /> IA Académica
            </h3>
            <div className="space-y-2">
              <button 
                onClick={handleCorrection}
                disabled={isProcessing}
                className="w-full flex items-center gap-3 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              >
                {isProcessing ? <Loader2 size={18} className="animate-spin text-academic-600" /> : <ClipboardCheck size={18} className="text-academic-600" />}
                Corregir Ortografía
              </button>
              <button 
                onClick={handleGenerateTOC}
                disabled={isProcessing}
                className="w-full flex items-center gap-3 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              >
                <List size={18} className="text-academic-600" />
                Generar Índice
              </button>
              <button 
                onClick={() => triggerRewardedAction(() => alert('Estructura generada'))}
                className="w-full flex items-center gap-3 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              >
                <Wand2 size={18} className="text-academic-600" />
                Auto-maquetar
              </button>
              <button className="w-full flex items-center gap-3 p-3 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200">
                <BookMarked size={18} className="text-academic-600" />
                Generar Citas APA
              </button>
            </div>
          </div>

          {toc.length > 0 && (
            <div className="card p-4">
              <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Índice Sugerido</h3>
              <ul className="space-y-2">
                {toc.map((item, i) => (
                  <li key={i} className="text-xs text-slate-600 truncate border-l-2 border-academic-100 pl-3 py-1 hover:border-academic-400 transition-colors cursor-pointer">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {showRewarded && (
            <RewardedAd featureName="Maquetación Avanzada" onComplete={handleRewardComplete} />
          )}
        </div>

        {/* Editor Main Area */}
        <div className="lg:col-span-9 space-y-4">
          <div className="card overflow-hidden flex flex-col min-h-[700px]">
            {/* Editor Toolbar */}
            <div className="bg-slate-50 border-b border-slate-200 p-2 flex items-center flex-wrap gap-1">
              <div className="flex items-center bg-white border border-slate-200 rounded-md p-1 mr-2">
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600"><Type size={16} /></button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 ml-1 flex items-center gap-1 text-xs font-bold">12 <ChevronDown size={12} /></button>
              </div>
              <div className="flex items-center bg-white border border-slate-200 rounded-md p-1 mr-2">
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 font-bold">B</button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 italic">I</button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600 underline">U</button>
              </div>
              <div className="flex items-center bg-white border border-slate-200 rounded-md p-1 mr-2">
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600"><AlignLeft size={16} /></button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600"><List size={16} /></button>
              </div>
              <div className="flex-1"></div>
              <button 
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-1.5 hover:bg-slate-100 rounded text-slate-600"
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            </div>

            {/* Editor Textarea */}
            <div className="flex-1 bg-slate-100 p-4 sm:p-8 overflow-y-auto flex justify-center">
              <textarea 
                className="academic-page resize-none focus:outline-none focus:ring-1 focus:ring-academic-200 w-full max-w-[21cm] shadow-xl"
                placeholder="Comienza a escribir tu documento académico aquí..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center text-xs text-slate-400 px-2">
            <span>Palabras: {content.trim() ? content.trim().split(/\s+/).length : 0}</span>
            <span>Guardado automáticamente</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
