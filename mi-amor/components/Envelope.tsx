
import React from 'react';
import { Heart } from 'lucide-react';

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

const Envelope: React.FC<EnvelopeProps> = ({ isOpen, onOpen }) => {
  return (
    <div 
      onClick={!isOpen ? onOpen : undefined}
      className={`relative w-80 h-56 transition-all duration-700 cursor-pointer hover:translate-y-[-10px] ${isOpen ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100 opacity-100'}`}
    >
      {/* Back side */}
      <div className="absolute inset-0 bg-rose-200 rounded-lg shadow-lg overflow-hidden border border-rose-300">
        {/* Paper visual inside */}
        <div className="absolute top-2 left-2 right-2 h-40 bg-white rounded-sm shadow-inner"></div>
      </div>

      {/* Flap */}
      <div 
        className={`absolute top-0 left-0 w-full h-full bg-rose-300 transition-transform duration-700 origin-top z-20 rounded-t-lg shadow-inner flex items-center justify-center`}
        style={{ clipPath: 'polygon(0 0, 50% 50%, 100% 0)' }}
      >
      </div>

      {/* Front faces */}
      <div className="absolute inset-0 z-10">
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-rose-100 border-r border-rose-200" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-full bg-rose-100 border-l border-rose-200" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' }}></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-rose-50" style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }}></div>
      </div>

      {/* Seal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 transition-transform hover:scale-125">
        <div className="bg-white rounded-full p-4 shadow-xl border-2 border-rose-100">
          <Heart className="text-rose-500 fill-rose-500" size={32} />
        </div>
      </div>

      {/* Text hint in Portuguese */}
      <div className="absolute -bottom-12 left-0 w-full text-center text-rose-500 font-bold animate-pulse text-lg italic">
        Abra com todo o seu amor! ❤️
      </div>
    </div>
  );
};

export default Envelope;
