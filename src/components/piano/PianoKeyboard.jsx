import React from "react";
import PianoKey from "./PianoKey";

const NOTES = [
  { note: "Do", isBlack: false },
  { note: "Do#", isBlack: true },
  { note: "Ré", isBlack: false },
  { note: "Ré#", isBlack: true },
  { note: "Mi", isBlack: false },
  { note: "Fa", isBlack: false },
  { note: "Fa#", isBlack: true },
  { note: "Sol", isBlack: false },
  { note: "Sol#", isBlack: true },
  { note: "La", isBlack: false },
  { note: "La#", isBlack: true },
  { note: "Si", isBlack: false },
];

export default function PianoKeyboard({
  correctNote,
  wrongNote,
  onKeyPress,
  debug,
}) {
  return (
    <div className="relative flex">
      {NOTES.map((n, i) => (
        <PianoKey
          key={i}
          note={n.note}
          isBlack={n.isBlack}
          isCorrect={correctNote === n.note}
          isWrong={wrongNote === n.note}
          debug={debug}
          onClick={() => onKeyPress(n.note)}
        />
      ))}
    </div>
  );
}
