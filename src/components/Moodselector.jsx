import React from "react";
import moods from "../data/moods";

const MoodSelector = ({ selectedMood, onSelectMood }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {moods.map((mood) => (
        <button
          key={mood}
          onClick={() => onSelectMood(mood)}
          className={`px-4 py-2 rounded-lg text-white font-medium shadow ${
            selectedMood === mood
              ? "bg-blue-700"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {mood}
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
