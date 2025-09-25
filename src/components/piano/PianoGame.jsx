import React, { useState, useEffect } from "react";
import PianoKeyboard from "./PianoKeyboard";
import { Settings, Volume2, VolumeX } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { playNote } from "../../utils/sounds";

const NOTES = ["Do", "Ré", "Mi", "Fa", "Sol", "La", "Si"];

export default function PianoGame() {
  const [targetNote, setTargetNote] = useState(null);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [lastWrong, setLastWrong] = useState(null);
  const [debug, setDebug] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [score, setScore] = useState(0);

  const generateTarget = () => {
    const random = NOTES[Math.floor(Math.random() * NOTES.length)];
    setTargetNote(random);
    setLastCorrect(null);
    setLastWrong(null);
  };

  useEffect(() => {
    generateTarget();
  }, []);

  const handleKeyPress = (note) => {
    if (soundEnabled) {
      playNote(note);
    }

    if (note === targetNote) {
      setLastCorrect(note);
      setScore(prev => prev + 1);
      setTimeout(() => generateTarget(), 800);
    } else {
      setLastWrong(note);
      setLastCorrect(targetNote);
      setTimeout(() => generateTarget(), 1200);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col  items-center p-4">
      {/* Score */}
      <div className="mb-8">
        <div className="text-center">
          <div className="text-2xl font-bold text-white mb-2">Score: {score}</div>
        </div>
      </div>

      {/* Note cible */}
      <div className="mb-12 text-center">
        <h2 className="text-xl md:text-2xl mb-4 text-gray-300">
          Joue la note :
        </h2>
        <div className="text-5xl md:text-6xl font-bold text-yellow-400">
          {targetNote}
        </div>
      </div>

      {/* Piano centré */}
      <div className="mb-8 flex justify-center w-full">
        <PianoKeyboard
          correctNote={lastCorrect}
          wrongNote={lastWrong}
          onKeyPress={handleKeyPress}
          debug={debug}
        />
      </div>

      {/* Contrôles */}
      <div className="flex flex-col sm:flex-row gap-6 bg-gray-900 p-6 rounded-lg border border-gray-700">
        {/* Debug */}
        <div className="flex items-center gap-3">
          <Settings className="h-4 w-4 text-gray-400" />
          <Label htmlFor="debug-mode" className="text-gray-300 cursor-pointer">
            Debug
          </Label>
          <Switch
            id="debug-mode"
            checked={debug}
            onCheckedChange={setDebug}
          />
        </div>

        {/* Son */}
        <div className="flex items-center gap-3">
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-gray-400" />
          ) : (
            <VolumeX className="h-4 w-4 text-gray-400" />
          )}
          <Label htmlFor="sound-mode" className="text-gray-300 cursor-pointer">
            Son
          </Label>
          <Switch
            id="sound-mode"
            checked={soundEnabled}
            onCheckedChange={setSoundEnabled}
          />
        </div>
      </div>

      {/* Messages de feedback */}
      {(lastCorrect || lastWrong) && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
          {lastCorrect && !lastWrong && (
            <div className="bg-green-600 text-white px-6 py-3 rounded-lg text-xl font-bold">
              ✅ Correct !
            </div>
          )}
          {lastWrong && (
            <div className="bg-red-600 text-white px-6 py-3 rounded-lg text-xl font-bold">
              ❌ C'était "{lastCorrect}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}