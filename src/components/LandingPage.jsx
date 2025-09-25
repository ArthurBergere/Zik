// src/components/LandingPage.jsx

import React from "react";
import { Music, Piano } from "lucide-react";

// Notes flottantes
const FloatingNotes = () => {
  const notes = ["♪", "♫", "♭", "♯", "𝄞", "𝄢"];
  const noteElements = Array.from({ length: 12 }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}vw`,
      fontSize: `${Math.random() * 2 + 1.5}rem`,
      animationDuration: `${Math.random() * 15 + 10}s`,
      animationDelay: `${Math.random() * 10}s`,
      opacity: 0.6,
    };
    return (
      <span key={i} className="floating-note text-white/70" style={style}>
        {notes[Math.floor(Math.random() * notes.length)]}
      </span>
    );
  });
  return <div className="absolute inset-0 z-0 overflow-hidden">{noteElements}</div>;
};

// Bande de touches piano stylisées en bas
const PianoKeys = () => (
  <div className="absolute bottom-0 left-0 w-full h-24 flex">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className={`flex-1 border border-black/20 ${
          i % 2 === 0 ? "bg-white/90" : "bg-black/80"
        }`}
      />
    ))}
  </div>
);

export default function LandingPage({ onModeSelect }) {
  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen w-full
                 bg-gradient-to-br from-black via-neutral-900 to-zinc-950
                 text-white overflow-hidden animate-gradient-pan"
      style={{ backgroundSize: "200% 200%" }}
    >
      <FloatingNotes />
      <PianoKeys />

      <main className="relative z-10 flex flex-col items-center text-center p-8">
<h1
  className="text-5xl md:text-7xl font-extrabold tracking-tight leading-snug pb-2
             bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-yellow-200
             drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
>
  Apprenez le solfège avec Zik 🎵
</h1>

        <p className="mt-4 max-w-xl text-lg md:text-xl text-gray-300">
          La musique n’a jamais été aussi simple et amusante.<br />
          Choisissez votre instrument et lancez-vous !
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          {/* Bouton Solfège */}
          <button
            onClick={() => onModeSelect("solfege")}
            className="group relative flex flex-col items-center justify-center p-8 
                       bg-gradient-to-br from-white/10 to-white/5 
                       border border-white/20 rounded-2xl
                       shadow-lg shadow-black/30
                       transition-all duration-300 hover:scale-105 hover:shadow-white/20"
          >
            <Music className="h-16 w-16 text-yellow-200 group-hover:text-yellow-300 transition-colors duration-300" />
            <h2 className="mt-4 text-3xl font-bold text-white">Solfège</h2>
            <p className="mt-1 text-gray-400">Maîtrisez la lecture de notes</p>
          </button>

          {/* Bouton Piano */}
          <button
            onClick={() => onModeSelect("piano")}
            className="group relative flex flex-col items-center justify-center p-8 
                       bg-gradient-to-br from-white/10 to-white/5 
                       border border-white/20 rounded-2xl
                       shadow-lg shadow-black/30
                       transition-all duration-300 hover:scale-105 hover:shadow-white/20
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Piano className="h-16 w-16 text-yellow-200 group-hover:text-yellow-300 transition-colors duration-300" />
            <h2 className="mt-4 text-3xl font-bold text-white">Piano</h2>
            <p className="mt-1 text-gray-400">Jouez vos premières mélodies</p>
          </button>
        </div>
      </main>
    </div>
  );
}
