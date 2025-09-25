import React, { useState } from "react";
import { Music, Piano } from "lucide-react";

export default function Header({ mode, setMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Solfège", value: "solfege", icon: <Music className="w-5 h-5" /> },
    { name: "Piano", value: "piano", icon: <Piano className="w-5 h-5" /> },
  ];

  const handleNavClick = (value) => {
    setMode(value);
    setIsOpen(false); // ferme le menu après clic
  };

  return (
    <header className="relative z-20 w-full bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <button
          onClick={() => {
            setMode(null);
            setIsOpen(false);
          }}
          className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(255,255,150,0.4)]"
        >
          Zik
        </button>

        {/* Navigation desktop */}
        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => {
            const isActive = mode === item.value;
            return (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-yellow-300 drop-shadow-[0_0_6px_rgba(255,255,150,0.6)]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Bouton mobile menu */}
        <button
          className="md:hidden text-gray-300 hover:text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Navigation mobile */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-black/80 backdrop-blur-md border-t border-white/10">
          {navItems.map((item) => {
            const isActive = mode === item.value;
            return (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`flex items-center gap-2 text-base font-medium transition-colors ${
                  isActive
                    ? "text-yellow-300 drop-shadow-[0_0_6px_rgba(255,255,150,0.6)]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
