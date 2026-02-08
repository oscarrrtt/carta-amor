
import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Send, RefreshCw, PenTool } from 'lucide-react';
import Envelope from './components/Envelope';
import LetterOverlay from './components/LetterOverlay';
import FloatingHearts from './components/FloatingHearts';
import PuzzleGame from './components/PuzzleGame';
import SuccessView from './components/SuccessView';
import { generateLovePoem } from './services/geminiService';

// ==========================================
// 💌 CARTA PERSONALIZADA 💌
// ==========================================
const ESTA_ES_MI_CARTA = `
Meu amor, minha eterna estranha, 

Em alguns dias, o mundo celebrará o amor com flores baratas e promessas passageiras. Eles chamarão a isso o Dia de São Valentim. Para mim, é um dia perigoso. Um lembrete de que o amor, o verdadeiro amor, é algo muito mais selvagem e profundo. 

E o que eu sinto por você, essa força caótica que me redefiniu desde o primeiro olá, merece mais do que uma celebração de um só dia. Merece uma eternidade. 

Mas comecemos pelo simples. 

Eu não quero te pedir para seres minha "Valentina". Isso seria demasiado pequeno para a imensidão que és. 
Em vez disso, peço algo mais sério, mais fundamental. Peço-te permissão. 

Permite-me, neste 14 de Fevereiro, declarar oficialmente o que minha alma já sabe todos os dias: que meu único ofício, meu único vício, é te amar. 

Geovanna, aceitas este devoto quebrado como teu Valentin? 

Com todo o amor que me constitui. 

Voce me completa 
`;
// ==========================================

const App: React.FC = () => {
  const [userText, setUserText] = useState(ESTA_ES_MI_CARTA.trim());
  const [isEditing, setIsEditing] = useState(false); // Iniciamos en modo visualización
  
  const [isOpen, setIsOpen] = useState(false);
  const [aiPoem, setAiPoem] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGameUnlocked, setIsGameUnlocked] = useState(false);
  const [showPuzzle, setShowPuzzle] = useState(false);
  const [isValentineAccepted, setIsValentineAccepted] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleSave = () => {
    if (userText.trim().length > 0) {
      setIsEditing(false);
      setShowPuzzle(true);
    } else {
      alert("Por favor, escreva algo antes de fechar o envelope! ❤️");
    }
  };

  const handleSurprise = async () => {
    setIsGenerating(true);
    try {
      const poem = await generateLovePoem(userText);
      setAiPoem(poem);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (isValentineAccepted) {
    return <SuccessView onReset={() => setIsValentineAccepted(false)} />;
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 to-pink-100 p-4">
      <FloatingHearts />
      
      {/* Header */}
      <div className="absolute top-8 text-center z-10 px-4">
        <h1 className="text-3xl md:text-5xl font-serif-elegant text-rose-600 mb-2 drop-shadow-sm">
          {isEditing ? "Crie sua Carta de Amor" : "Um Presente Especial para Você"}
        </h1>
        <p className="text-rose-400 italic font-medium">
          {isEditing ? "Escreva sua mensagem aqui embaixo" : "Resolva o mistério para desbloquear..."}
        </p>
      </div>

      {/* Main Interaction Area */}
      <div className="relative w-full max-w-lg mt-20 flex justify-center">
        {isEditing ? (
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-rose-100 w-full">
            <div className="flex items-center gap-2 mb-4 text-rose-500">
              <PenTool size={20} />
              <h2 className="text-xl font-bold font-serif-elegant">Escreva sua carta:</h2>
            </div>
            <textarea
              className="w-full h-64 p-4 rounded-xl border-2 border-rose-200 focus:border-rose-400 focus:ring-0 resize-none font-handwriting text-2xl text-rose-800 bg-rose-50/30"
              placeholder="Escreva tudo o que sente..."
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
            />
            <button
              onClick={handleSave}
              className="mt-6 w-full py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-rose-200 transition-all flex items-center justify-center gap-2"
            >
              <Send size={20} /> Selar e Guardar Envelope
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            {isGameUnlocked ? (
              <>
                <Envelope isOpen={isOpen} onOpen={handleOpen} />
                {isOpen && (
                  <LetterOverlay 
                    text={userText} 
                    aiPoem={aiPoem}
                    onAccept={() => setIsValentineAccepted(true)}
                    onClose={() => setIsOpen(false)}
                    onEdit={() => {
                      setIsOpen(false);
                      setIsEditing(true);
                      setIsGameUnlocked(false);
                    }}
                  />
                )}
              </>
            ) : (
              <div className="text-center p-12 bg-white/50 backdrop-blur-md rounded-3xl border-2 border-dashed border-rose-300 shadow-xl">
                <Heart className="mx-auto text-rose-300 mb-4 animate-pulse" size={72} />
                <p className="text-rose-500 font-bold text-2xl font-serif-elegant mb-2">Acesso Bloqueado!</p>
                <p className="text-rose-400 text-sm mb-8 italic">O envelope só se abrirá para quem conhece bem o nosso amor.</p>
                <button 
                  onClick={() => setShowPuzzle(true)}
                  className="bg-rose-500 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-rose-600 hover:scale-105 transition-all active:scale-95"
                >
                  Resolver Desafios ❤️
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showPuzzle && (
        <PuzzleGame 
          onSuccess={() => {
            setIsGameUnlocked(true);
            setShowPuzzle(false);
          }}
          onClose={() => !isGameUnlocked && setShowPuzzle(false)}
        />
      )}

      {!isEditing && isGameUnlocked && !isOpen && (
        <div className="fixed bottom-10 right-10 flex flex-col items-end gap-3 z-50">
          <button
            onClick={handleSurprise}
            disabled={isGenerating}
            className={`p-4 rounded-full shadow-2xl transition-all ${
              isGenerating ? 'bg-gray-400' : 'bg-gradient-to-r from-purple-500 to-rose-500 hover:scale-110'
            } text-white`}
          >
            {isGenerating ? <RefreshCw className="animate-spin" /> : <Sparkles />}
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
