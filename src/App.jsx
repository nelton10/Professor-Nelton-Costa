import React, { useState, useEffect, memo } from 'react';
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
 * enquanto o utilizador está a escrever, garantindo uma boa experiência de utilização.
 */
const FormUI = memo(({ formData, setFormData, onSubmit }) => (
  <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-slate-100 animate-in fade-in duration-500">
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
          className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-indigo-100 transition-all text-slate-800 placeholder:text-slate-300"
        />
      </div>
      
      <button 
        type="submit" 
        disabled={!formData.tema} 
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
      >
        <Sparkles size={18} /> GERAR AGORA
      </button>
    </form>
  </div>
));

export default function App() {
  const [loading, setLoading] = useState(false);
  const [slideData, setSlideData] = useState(null);
  const [formData, setFormData] = useState({ tema: '' });

  /**
   * Função para gerar o conteúdo
   * No futuro, poderás substituir o setTimeout pela chamada real à API do Gemini
   */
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
            pontos: ["Definição e conceitos base", "Importância do estudo deste assunto", "Contextualização no currículo"] 
          },
          { 
            titulo: "Desenvolvimento", 
            pontos: ["Análise detalhada dos pontos principais", "Exemplos práticos para os alunos", "Curiosidades relevantes"] 
          },
          { 
            titulo: "Conclusão e Revisão", 
            pontos: ["Resumo dos tópicos abordados", "Pergunta para debate em sala", "Próximos passos da aprendizagem"] 
          }
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Barra de Navegação Superior */}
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
              className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full hover:bg-slate-200 transition-colors"
            >
              NOVO
            </button>
          )}
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 pt-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-200 rounded-full blur-xl animate-pulse"></div>
              <Loader2 className="animate-spin text-indigo-600 relative z-10" size={56} />
            </div>
            <div className="text-center">
              <p className="font-black text-indigo-900 text-lg animate-pulse">A IA ESTÁ A ESCREVER...</p>
              <p className="text-slate-400 text-sm font-medium">Isto demora apenas alguns segundos</p>
            </div>
          </div>
        ) : !slideData ? (
          <FormUI formData={formData} setFormData={setFormData} onSubmit={generateSlides} />
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700 ease-out">
            <div className="bg-indigo-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <Sparkles className="absolute top-4 right-4 text-indigo-400 opacity-30" size={40} />
              <p className="text-indigo-300 font-black text-xs uppercase tracking-widest mb-2">Título da Aula</p>
              <h2 className="text-3xl font-black leading-tight break-words uppercase">
                {slideData.titulo}
              </h2>
            </div>
            
            <div className="space-y-4">
              {slideData.slides.map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-black text-sm">
                      {i + 1}
                    </span>
                    <h3 className="font-black text-slate-800 text-lg uppercase tracking-tight leading-none">
                      {s.titulo}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {s.pontos.map((p, j) => (
                      <li key={j} className="text-slate-600 font-bold flex items-start gap-3 text-sm leading-relaxed">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0"></div>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 gap-3 pt-4">
              <button className="w-full p-5 bg-emerald-600 text-white rounded-2xl font-black shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 active:scale-95 transition-all">
                <FileDown size={20} /> DESCARREGAR PARA POWERPOINT
              </button>
              <button 
                onClick={() => setSlideData(null)}
                className="w-full p-4 text-slate-400 font-black flex items-center justify-center gap-2 hover:text-slate-600 transition-colors"
              >
                <ChevronLeft size={18} /> COMEÇAR DE NOVO
              </button>
            </div>
          </div>
        )}
      </main>
      
      <footer className="max-w-md mx-auto p-12 text-center">
        <div className="flex justify-center gap-4 mb-4 text-slate-300">
          <BookOpen size={20} />
          <BrainCircuit size={20} />
        </div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
          EduAI Pro © 2026 • Made for Teachers
        </p>
      </footer>
    </div>
  );
}