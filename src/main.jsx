import React, { useState, useEffect, memo } from 'react';
import ReactDOM from 'react-dom/client';
import { 
  BrainCircuit, 
  Loader2, 
  Presentation, 
  Sparkles, 
  FileDown, 
  ChevronLeft,
  BookOpen
} from 'lucide-react';

/**
 * FORMULÁRIO MEMOIZADO
 * Esta técnica é crucial para que o teclado dos dispositivos móveis não feche
 * enquanto o utilizador está a escrever.
 */
const FormUI = memo(({ formData, setFormData, onSubmit }) => (
  <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-slate-100">
    <div className="flex items-center gap-3 mb-8">
      <div className="bg-indigo-50 p-3 rounded-2xl">
        <Presentation className="text-indigo-600" size={28} />
      </div>
      <div>
        <h2 className="text-xl font-black text-slate-800">Criar Material</h2>
        <p className="text-sm text-slate-500 font-medium">Define o tema da tua aula</p>
      </div>
    </div>
    
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-600 ml-1">Assunto ou Tema</label>
        <input 
          required 
          type="text" 
          placeholder="Ex: Sistema Solar, Verbos ou II Guerra" 
          value={formData.tema} 
          onChange={e => setFormData(p => ({...p, tema: e.target.value}))} 
          className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-100 transition-all text-slate-800"
        />
      </div>
      
      <button 
        type="submit" 
        disabled={!formData.tema} 
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all disabled:opacity-50"
      >
        <Sparkles size={18} /> GERAR AGORA
      </button>
    </form>
  </div>
));

function App() {
  const [loading, setLoading] = useState(false);
  const [slideData, setSlideData] = useState(null);
  const [formData, setFormData] = useState({ tema: '' });

  const generateSlides = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulação da Inteligência Artificial
    setTimeout(() => {
      setSlideData({
        titulo: formData.tema,
        slides: [
          { 
            titulo: "Introdução ao Tema", 
            pontos: ["Definição e conceitos base", "Importância do estudo", "Contextualização"] 
          },
          { 
            titulo: "Desenvolvimento", 
            pontos: ["Análise detalhada", "Exemplos práticos", "Curiosidades"] 
          },
          { 
            titulo: "Conclusão", 
            pontos: ["Resumo dos tópicos", "Pergunta para debate", "Próximos passos"] 
          }
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-md mx-auto p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <BrainCircuit size={22} />
            </div>
            <h1 className="font-black text-xl tracking-tight uppercase">
              EduAI <span className="text-indigo-600">Pro</span>
            </h1>
          </div>
          {slideData && (
            <button 
              onClick={() => setSlideData(null)}
              className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full"
            >
              NOVO
            </button>
          )}
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 pt-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-6">
            <Loader2 className="animate-spin text-indigo-600" size={56} />
            <p className="font-black text-indigo-900 text-lg animate-pulse">A IA ESTÁ A ESCREVER...</p>
          </div>
        ) : !slideData ? (
          <FormUI formData={formData} setFormData={setFormData} onSubmit={generateSlides} />
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
            <div className="bg-indigo-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative">
              <Sparkles className="absolute top-4 right-4 text-indigo-400 opacity-30" size={40} />
              <p className="text-indigo-300 font-black text-xs uppercase mb-2">Título da Aula</p>
              <h2 className="text-3xl font-black leading-tight uppercase">
                {slideData.titulo}
              </h2>
            </div>
            
            <div className="space-y-4">
              {slideData.slides.map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-black text-sm">
                      {i + 1}
                    </span>
                    <h3 className="font-black text-slate-800 text-lg uppercase leading-none">
                      {s.titulo}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {s.pontos.map((p, j) => (
                      <li key={j} className="text-slate-600 font-bold flex items-start gap-3 text-sm">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0"></div>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <button className="w-full p-5 bg-emerald-600 text-white rounded-2xl font-black shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
              <FileDown size={20} /> EXPORTAR PARA POWERPOINT
            </button>
          </div>
        )}
      </main>
      
      <footer className="max-w-md mx-auto p-12 text-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
        EduAI Pro © 2026 • Made for Teachers
      </footer>
    </div>
  );
}

export default App;