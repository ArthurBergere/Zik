import React from "react";

export default function PianoKey({
  note,
  isBlack,
  isCorrect,
  isWrong,
  debug,
  onClick,
}) {
  let baseStyle = isBlack
    ? "w-10 h-32 -ml-5 z-20"
    : "w-14 h-48 border border-gray-800 z-10";

  let colorStyle = "";
  if (isCorrect) {
    colorStyle = "bg-green-500";
  } else if (isWrong) {
    colorStyle = "bg-red-500";
  } else {
    colorStyle = isBlack ? "bg-black" : "bg-white";
  }

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${colorStyle} relative rounded-b-md flex items-end justify-center pb-2 text-xs text-orange-700`}
    >
      {debug && note}
    </button>
  );
}
