
import React, { useState } from 'react';
import { X, Trophy, AlertCircle, Heart } from 'lucide-react';

interface PuzzleGameProps {
  onSuccess: () => void;
  onClose: () => void;
}

const PuzzleGame: React.FC<PuzzleGameProps> = ({ onSuccess, onClose }) => {
  const [answer, setAnswer] = useState("");
  const [step, setStep] = useState(0);
  const [error, setError] = useState(false);

  // ==========================================
  // 🔑 RESPOSTAS ATUALIZADAS (2025) 🔑
  // ==========================================
  const riddles = [
    {
      question: "Em que dia nos conhecemos?",
      answers: [
        "27 de abril de 2025", 
        "27/04/2025", 
        "27/4/2025", 
        "27 abril 2025", 
        "27042025", 
        "vinte e sete de abril"
      ], 
      hint: "Pensa naquele dia mágico em abril de 2025... ❤️"
    },
    {
      question: "Em que dia começamos a namorar?",
      answers: [
        "12 de maio de 2025", 
        "12/05/2025", 
        "12/5/2025", 
        "12 maio 2025", 
        "12052025", 
        "doze de maio"
      ],
      hint: "O dia em que o meu mundo mudou para sempre em 2025... ❤️"
    },
    {
      question: "Qual é o apelido especial que você me deu e que eu mais amo?",
      answers: [
        "bebe rena", 
        "bebê rena", 
        "meu bebe rena", 
        "meu bebê rena"
      ],
      hint: "Aquele nome carinhoso que só você me chama... 🦌"
    }
  ];
  // ==========================================

  const normalize = (str: string) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") 
      .replace(/[^a-z0-9]/g, '') 
      .trim();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userAnswerNormalized = normalize(answer);
    const isCorrect = riddles[step].answers.some(correct => normalize(correct) === userAnswerNormalized);

    if (isCorrect) {
      setError(false);
      if (step < riddles.length - 1) {
        setStep(step + 1);
        setAnswer("");
      } else {
        onSuccess();
      }
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-rose-950/60 backdrop-blur-md">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border-4 border-rose-200 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="bg-rose-500 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Trophy size={24} />
            <h2 className="text-xl font-bold font-serif-elegant">Desafio do Amor</h2>
          </div>
          <button onClick={onClose} className="hover:rotate-90 transition-transform p-1">
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="flex gap-2">
              {riddles.map((_, i) => (
                <div key={i} className={`h-2 w-12 rounded-full transition-all duration-500 ${i <= step ? 'bg-rose-500' : 'bg-rose-100'}`} />
              ))}
            </div>
          </div>

          <div className="text-center mb-8 min-h-[100px] flex flex-col items-center justify-center">
            <span className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-2">Questão {step + 1} de {riddles.length}</span>
            <p className="text-xl text-rose-800 font-medium leading-relaxed italic px-2">
              "{riddles[step].question}"
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                autoFocus
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Sua resposta..."
                className={`w-full px-6 py-4 rounded-xl border-2 text-center text-2xl transition-all outline-none font-handwriting ${
                  error ? 'border-red-400 bg-red-50 animate-shake text-red-600' : 'border-rose-200 focus:border-rose-500 bg-rose-50/30 text-rose-600'
                }`}
              />
              {error && (
                <div className="absolute -bottom-6 left-0 w-full text-center text-red-500 text-xs font-bold flex items-center justify-center gap-1">
                  <AlertCircle size={12} /> Resposta errada! hihihihihi
                </div>
              )}
            </div>

            <button type="submit" className="w-full mt-6 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-rose-200 transition-all flex items-center justify-center gap-2 active:scale-95">
              Confirmar <Heart size={18} className="fill-white" />
            </button>
          </form>

          <div className="mt-8 p-4 bg-rose-50 rounded-lg border border-rose-100">
             <p className="text-center text-rose-400 text-sm italic">
              <span className="font-bold">Dica:</span> {riddles[step].hint}
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};

export default PuzzleGame;
