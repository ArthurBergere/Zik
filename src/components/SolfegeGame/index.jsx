import React, { useEffect, useState, useCallback } from 'react';
import Staff from './Staff';
import { NOTE_POSITIONS } from './data';
import NoteSVG from './NoteSVG';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ChartLine, RotateCcw, SkipForward, Trophy, Target, Percent, CheckCircle2, XCircle, Settings } from "lucide-react";
import * as Tone from "tone";

const ALL_NOTES = Object.keys(NOTE_POSITIONS);
const NOTE_NAMES = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
const NOTE_FREQUENCIES = {
  do: "C4",
  re: "D4",
  mi: "E4",
  fa: "F4",
  sol: "G4",
  la: "A4",
  si: "B4",
};
function randomNote() {
  return ALL_NOTES[Math.floor(Math.random() * ALL_NOTES.length)];
}

export default function SolfegeGame() {
  const [sampler, setSampler] = useState(null);
  const [currentNote, setCurrentNote] = useState(() => randomNote());
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [options, setOptions] = useState([]);
  const [debug, setDebug] = useState(false);
  
  const [gameMode, setGameMode] = useState("sol"); 
  const [currentClef, setCurrentClef] = useState("sol"); // 'sol' ou 'fa'

  const [showMessage, setShowMessage] = useState(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(false);

  // --- LOGIC ---
  const generateNewQuestion = useCallback(() => {
    let nextClef = gameMode;
    if (gameMode === 'combo') {
      // En mode combo, choisit une clé au hasard pour chaque question
      nextClef = Math.random() < 0.5 ? 'sol' : 'fa';
    }
    setCurrentClef(nextClef);
    setCurrentNote(randomNote());
    setShowMessage(false);
    setMessage('');
  }, [gameMode]);

  const buildOptions = useCallback(() => {
    const arr = [...NOTE_NAMES];
    // Mélange des options (Fisher-Yates shuffle)
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setOptions(arr);
  }, []);

  useEffect(() => {
    buildOptions();
  }, [currentNote, buildOptions]);
 useEffect(() => {
    const s = new Tone.Sampler({
      urls: {
        A0: "A0.mp3",
        C1: "C1.mp3",
        "D#1": "Ds1.mp3",
        "F#1": "Fs1.mp3",
        A1: "A1.mp3",
        C2: "C2.mp3",
        "D#2": "Ds2.mp3",
        "F#2": "Fs2.mp3",
        A2: "A2.mp3",
        C3: "C3.mp3",
        "D#3": "Ds3.mp3",
        "F#3": "Fs3.mp3",
        A3: "A3.mp3",
        C4: "C4.mp3",
        "D#4": "Ds4.mp3",
        "F#4": "Fs4.mp3",
        A4: "A4.mp3",
        C5: "C5.mp3",
        "D#5": "Ds5.mp3",
        "F#5": "Fs5.mp3",
        A5: "A5.mp3",
        C6: "C6.mp3",
        "D#6": "Ds6.mp3",
        "F#6": "Fs6.mp3",
        A6: "A6.mp3",
        C7: "C7.mp3",
        "D#7": "Ds7.mp3",
        "F#7": "Fs7.mp3",
        A7: "A7.mp3",
        C8: "C8.mp3",
      },
      release: 1,
      baseUrl: "https://tonejs.github.io/audio/salamander/", 
    }).toDestination();

    setSampler(s);
  }, []);

    function playNote(noteName) {
    if (!sampler) return;
    const toneNote = NOTE_FREQUENCIES[noteName];
    sampler.triggerAttackRelease(toneNote, "2n");
  }


  // nouvelle question au changement
  useEffect(() => {
    generateNewQuestion();
  }, [gameMode, generateNewQuestion]);

  function handleAnswer(noteName) {
    playNote(noteName);

    const baseNote = currentNote.replace(/[0-9]/g, '');
    const isCorrect = noteName === baseNote;
    setIsCorrectAnswer(isCorrect);
    setMessage(isCorrect ? "Excellent !" : `La bonne réponse était ${baseNote}.`);
    setShowMessage(true);
    setScore(s => s + (isCorrect ? 1 : 0));
    setRounds(r => r + 1);

    setTimeout(generateNewQuestion, 1200);
  }

  function handleSkip() {
    generateNewQuestion();
  }

  function handleReset() {
    setScore(0);
    setRounds(0);
    generateNewQuestion();
  }

  const accuracy = rounds > 0 ? Math.round((score / rounds) * 100) : 0;
  const isGameInteractive = !showMessage;

  // --- RENDERING ---
  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        
        {/* === HEADER & STATS === */}
        <header className="flex justify-between items-center w-full mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ChartLine className="text-blue-500" />
            Solfège trainer
          </h1>
          <div className="flex items-center gap-4 sm:gap-6 text-slate-600">
            <div className="flex items-center gap-1.5" title="Bonnes réponses">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span className="font-bold text-lg">{score}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Précision">
              <Target className="h-5 w-5 text-green-500" />
              <span className="font-bold text-lg">{accuracy}%</span>
            </div>
          </div>
        </header>

       {/* === GAME MODE SELECTOR (Version optimisée) === */}
<div className="flex justify-center mb-8">
  <div className="relative flex items-center bg-slate-100/80 backdrop-blur-sm p-1.5 rounded-2xl border border-slate-200/60 shadow-lg">
    
    {/* Indicateur animé avec meilleur positionnement */}
    <div
      className="absolute inset-1 h-[calc(100%-12px)] rounded-xl bg-white shadow-lg 
                 border border-slate-200/40 transition-all duration-300 ease-out
                 backdrop-blur-sm"
      style={{
        width: `${100/3}%`,
        transform: `translateX(${
          gameMode === 'fa' ? '100%' :
          gameMode === 'combo' ? '200%' :
          '0%'
        })`
      }}
    />
    
    {/* Container des boutons avec meilleure structure */}
    <ToggleGroup
      type="single"
      value={gameMode}
      onValueChange={(value) => value && setGameMode(value)}
      className="relative z-10 flex w-full"
    >
      {[
        { value: 'sol', label: 'Clé de Sol', icon: '𝄞', color: 'text-emerald-600' },
        { value: 'fa', label: 'Clé de Fa', icon: '𝄢', color: 'text-blue-600' },
        { value: 'combo', label: 'Combo', icon: '♪', color: 'text-purple-600' }
      ].map(({ value, label, icon, color }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          className={`
            flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl
            font-medium text-sm transition-all duration-200 ease-out
            hover:scale-[1.02] active:scale-[0.98]
            data-[state=on]:${color} data-[state=on]:font-semibold
            data-[state=off]:text-slate-600 data-[state=off]:hover:text-slate-800
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/50
          `}
        >
          <span className="text-lg" aria-hidden="true">{icon}</span>
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">{value === 'combo' ? 'Mix' : label.split(' ')[2]}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </div>
</div>

        {/* === MAIN GAME AREA === */}
        <main className="w-full space-y-6">
          {/* Staff (Portée musicale) */}
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border border-gray-100">
            <Staff debug={debug} isCleDeSol={currentClef === 'sol'}>
              <NoteSVG note={currentNote} x={180} debug={debug} isCleDeSol={currentClef === 'sol'} />
            </Staff>
          </div>

          {/* Feedback Message */}
          <div className="min-h-[3rem] flex items-center justify-center text-center">
            {showMessage && (
              <div 
                key={rounds} // Force re-render for animation
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium animate-in fade-in-0 slide-in-from-bottom-2 duration-300 ${
                  isCorrectAnswer 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                {isCorrectAnswer ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                <span>{message}</span>
              </div>
            )}
          </div>
          
          {/* Answer Buttons */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {options.map(option => (
              <Button
                key={option}
                variant="outline"
                onClick={() => handleAnswer(option)}
                disabled={!isGameInteractive}
                className="capitalize h-16 text-lg font-semibold bg-white shadow-sm hover:bg-blue-50 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {option}
              </Button>
            ))}
          </div>
        </main>
        
        {/* === FOOTER & CONTROLS === */}
        <footer className="flex flex-col sm:flex-row items-center justify-between w-full mt-8 pt-4 border-t border-gray-200 gap-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={handleSkip} disabled={!isGameInteractive}>
              <SkipForward className="h-4 w-4 mr-2" /> Passer
            </Button>
            <Button variant="ghost" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" /> Réinitialiser
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Settings className="h-4 w-4 text-gray-500" />
            <Label htmlFor="debug-mode" className="text-sm text-gray-600">Debug</Label>
            <Switch id="debug-mode" checked={debug} onCheckedChange={setDebug} />
          </div>
        </footer>
      </div>
    </div>
  );
}