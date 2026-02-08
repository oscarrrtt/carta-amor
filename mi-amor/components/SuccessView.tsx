
import React from 'react';
import { Heart, Stars, PartyPopper } from 'lucide-react';

interface SuccessViewProps {
  onReset: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ onReset }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-rose-500 text-white p-6 overflow-hidden">
      {/* Background Hearts */}
      <div className="absolute inset-0 opacity-20">
         {Array.from({ length: 15 }).map((_, i) => (
           <Heart 
             key={i} 
             className="absolute animate-pulse" 
             style={{
               top: `${Math.random() * 100}%`,
               left: `${Math.random() * 100}%`,
               transform: `scale(${Math.random() * 3 + 1})`,
               animationDelay: `${Math.random() * 2}s`
             }}
           />
         ))}
      </div>

      <div className="relative z-10 text-center animate-in zoom-in duration-1000 max-w-3xl">
        <PartyPopper size={80} className="mx-auto mb-6 text-yellow-300 animate-bounce" />
        
        <h1 className="text-4xl md:text-6xl font-serif-elegant font-bold mb-6 drop-shadow-lg uppercase text-center px-4 leading-tight">
          EU SABIA QUE VOCÊ DIRIA SIM!
        </h1>

        <div className="text-lg md:text-2xl font-handwriting mb-10 opacity-95 mx-auto leading-relaxed px-4 space-y-6">
          <p className="text-2xl md:text-4xl font-bold text-yellow-200 drop-shadow-md mb-4">
            Minha rainha, a única coisa sem a qual eu jamais aceitaria viver! 👑
          </p>
          
          <p className="italic text-white">
            Eu te amo mais do que tudo nesta vida. Você é a minha princesa e me faz o homem mais feliz do mundo. Agradeço por absolutamente tudo; você é mais do que suficiente para mim. E eu quero te pedir para me deixar ser mau com todos os outros no mundo e só poder adorar você. Deixe-me ajoelhar o mundo aos meus pés enquanto eu me ajoelho aos seus. Permita-me condenar todo aquele que quebrar as minhas leis, por mais cruéis que lhe pareçam, e eu juro que me submeterei às suas sem questionar. Deixe-me fazer este mundo em pedaços se me apetecer, assim como você tem o poder de me despedaçar.
          </p>

          <p className="text-4xl md:text-6xl font-bold text-yellow-200 mt-8 animate-bounce drop-shadow-lg">
            EU TE AMO
          </p>
        </div>
        
        <div className="flex flex-col items-center gap-6 mt-8">
          <div className="flex gap-4">
            <Heart size={48} className="fill-white animate-ping" />
            <Heart size={48} className="fill-white animate-ping [animation-delay:0.5s]" />
            <Heart size={48} className="fill-white animate-ping [animation-delay:1s]" />
          </div>
          
          <button 
            onClick={onReset}
            className="mt-8 text-rose-100 text-sm underline underline-offset-4 hover:text-white transition-colors"
          >
            Ler a carta novamente
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 flex items-center gap-2 text-rose-200">
        <Stars size={20} />
        <span>Para todo o sempre</span>
        <Stars size={20} />
      </div>
    </div>
  );
};

export default SuccessView;
