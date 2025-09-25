import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import SolfegeGame from './components/SolfegeGame';
import Header from './components/Header';
import PianoGame from './components/piano/PianoGame';
export default function App() {
  const [mode, setMode] = useState(null); 

  if (!mode) {
    return <LandingPage onModeSelect={setMode} />;
  }
  return (
    <div className="bg-black text-gray-800 min-h-screen">
       <Header mode={mode} setMode={setMode} />
      <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        
      <main>
        {mode === "solfege" && <SolfegeGame />}
        {mode === "piano" && <PianoGame />}
      </main>
      </div>
    </div>
  );
}