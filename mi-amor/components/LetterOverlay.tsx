
import React, { useState } from 'react';
import { X, Heart, Sparkles, PenTool } from 'lucide-react';

interface LetterOverlayProps {
  text: string;
  aiPoem: string | null;
  onAccept: () => void;
  onClose: () => void;
  onEdit: () => void;
}

const LetterOverlay: React.FC<LetterOverlayProps> = ({ text, aiPoem, onAccept, onClose, onEdit }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showNoMsg, setShowNoMsg] = useState(false);

  const handleNoHover = () => {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 200;
    setNoButtonPos({ x: randomX, y: randomY });
    setShowNoMsg(true);
    setTimeout(() => setShowNoMsg(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-900/30 backdrop-blur-md animate-in fade-in duration-500">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#fffcf5] rounded-lg shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-700">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="relative z-10 flex justify-between items-center p-6 border-b border-rose-100 bg-white/50">
           <Heart className="text-rose-500 fill-rose-500" size={24} />
           <div className="flex items-center gap-4">
             <button onClick={onEdit} className="text-rose-300 hover:text-rose-600 transition-colors p-2" title="Editar carta">
               <PenTool size={20} />
             </button>
             <button onClick={onClose} className="text-rose-300 hover:text-rose-600 transition-colors p-2">
               <X size={24} />
             </button>
           </div>
        </div>

        <div className="relative z-10 flex-1 overflow-y-auto p-8 md:p-14 scrollbar-thin scrollbar-thumb-rose-200">
          <div className="font-handwriting text-3xl md:text-4xl text-rose-900 leading-relaxed whitespace-pre-wrap text-center mb-16">
            {text}
          </div>

          {aiPoem && (
            <div className="mt-10 pt-10 border-t border-rose-100">
              <div className="flex items-center gap-2 mb-6 justify-center text-rose-400 italic">
                <Sparkles size={18} />
                <span className="font-serif-elegant">Um pensamento extra para você...</span>
              </div>
              <div className="font-serif-elegant italic text-xl text-rose-700 text-center bg-white/60 p-8 rounded-2xl border border-rose-50 shadow-inner">
                {aiPoem}
              </div>
            </div>
          )}

          <div className="mt-24 py-12 border-t-4 border-double border-rose-200 text-center bg-gradient-to-b from-rose-50/50 to-transparent rounded-3xl">
            <h3 className="text-3xl md:text-4xl font-serif-elegant text-rose-600 mb-10 px-4 leading-tight">
              Mesmo com a distância... <br/>
              <span className="text-rose-400 italic text-2xl">Você aceita ser meu eterno Valentim?</span> 🌹
            </h3>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative min-h-[160px]">
              <button
                onClick={onAccept}
                className="px-14 py-5 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-2xl shadow-2xl hover:scale-110 transition-transform active:scale-95 z-20 flex items-center gap-3"
              >
                SIM, EU ACEITO! <Heart size={24} className="fill-white" />
              </button>

              <button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                style={{ transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)` }}
                className="px-10 py-3 bg-gray-200 text-gray-500 rounded-full font-bold text-lg transition-all duration-200 z-10 cursor-not-allowed opacity-80"
              >
                Não...
              </button>
            </div>

            {showNoMsg && (
              <p className="mt-6 text-rose-400 font-bold animate-bounce italic px-4">
                Oops! O botão "Não" fugiu... hihihihihi! Acho que você só tem uma opção! 😉
              </p>
            )}
          </div>

          <div className="mt-16 text-center pb-8">
             <Heart className="mx-auto text-rose-400 mb-3" size={40} />
             <p className="font-serif-elegant text-rose-500 italic text-xl">Para todo o sempre, seu.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetterOverlay;
