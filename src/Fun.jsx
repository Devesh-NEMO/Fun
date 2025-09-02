import { useState } from "react";

function Fun() {
  const moods = [
    { emoji: "😎", color: "bg-blue-500", text: "Chill Vibes" },
    { emoji: "🔥", color: "bg-red-500", text: "On Fire!" },
    { emoji: "🤖", color: "bg-gray-700", text: "Robot Mode" },
    { emoji: "🌸", color: "bg-pink-400", text: "Soft Mood" },
    { emoji: "⚡", color: "bg-yellow-400", text: "Energized" },
    { emoji: "🌌", color: "bg-purple-700", text: "Cosmic Flow" },
  ];

  const [mood, setMood] = useState(moods[0]);

  function changeMood() {
    const random = moods[Math.floor(Math.random() * moods.length)];
    setMood(random);
  }

  return (
    <div
      className={`${mood.color} h-screen flex flex-col items-center justify-center text-white transition-all duration-500`}
    >
      <h1 className="text-6xl">{mood.emoji}</h1>
      <p className="text-2xl mt-4">{mood.text}</p>
      <button
        onClick={changeMood}
        className="mt-6 px-6 py-2 bg-black/40 rounded-xl hover:bg-black/60 transition"
      >
        Change Mood
      </button>
    </div>
  );
}

export default Fun;
