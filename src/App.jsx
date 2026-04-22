import { useState, useEffect } from "react";
import Castle from "./components/01_Castle";

const POKEMON_LIST = [
  { id: 25, name: "Pikachu" },
  { id: 1, name: "Bulbasaur" },
  { id: 4, name: "Charmander" },
  { id: 7, name: "Squirtle" },
  { id: 133, name: "Eevee" },
  { id: 143, name: "Snorlax" },
  { id: 39, name: "Jigglypuff" },
  { id: 52, name: "Meowth" },
  { id: 54, name: "Psyduck" },
  { id: 94, name: "Gengar" },
  { id: 131, name: "Lapras" },
  { id: 152, name: "Chikorita" },
];

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [secretPokemon, setSecretPokemon] = useState(null);
  const [outsidePokemon, setOutsidePokemon] = useState(null);
  const [specialHelpers, setSpecialHelpers] = useState([]);

  const handleQuestion = (e) => {
    setQuestion(e.target.value);
  };

  const handleAnswer = (e) => {
    setAnswer(e.target.value);
  };

  useEffect(() => {
    if (answer.toLowerCase().includes("kon suay")) {
      const random = POKEMON_LIST[Math.floor(Math.random() * POKEMON_LIST.length)];
      setSecretPokemon(random);
    } else {
      setSecretPokemon(null);
      setOutsidePokemon(null);
    }
  }, [answer]);

  const handleSendOutside = () => {
    setOutsidePokemon(secretPokemon);
  };

  const handleSummonSpecialHelpers = () => {
    const shuffled = [...POKEMON_LIST].sort(() => Math.random() - 0.5);
    setSpecialHelpers(shuffled.slice(0, 4));
  };

  return (
    <div className="pb-80 py-10 gap-y-4 flex flex-col justify-center items-center min-h-screen bg-gray-800 text-white">
      <p className="text-purple-300">
        Message For JSD12
        <span className="text-yellow-300">
          {question ? question : " Waiting for message..."}
        </span>
      </p>
      <textarea
        value={question}
        onChange={handleQuestion}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />

      <p className="text-green-300">
        Reply from Secret Room:{" "}
        <span className="text-yellow-300">
          {answer ? answer : " Waiting for a reply..."}
        </span>
      </p>

      {outsidePokemon && (
        <button
          onClick={handleSummonSpecialHelpers}
          className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl"
        >
          Special Helpers
        </button>
      )}

      {specialHelpers.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4">
          {specialHelpers.map((p) => (
            <div key={p.id} className="flex flex-col items-center gap-1 p-3 border-2 border-purple-400 rounded-xl bg-gray-900 w-40">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`}
                alt={p.name}
                className="w-20 h-20 object-contain"
              />
              <p className="text-purple-300 font-bold">{p.name}</p>
            </div>
          ))}
        </div>
      )}

      {outsidePokemon && (
        <div className="flex flex-col items-center gap-2 p-4 border-2 border-yellow-400 rounded-xl bg-gray-900 w-64">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${outsidePokemon.id}.png`}
            alt={outsidePokemon.name}
            className="w-28 h-28 object-contain"
          />
          <p className="text-yellow-300 text-xl font-bold">{outsidePokemon.name}</p>
          <p className="text-green-300 text-sm">sent from Secret Room!</p>
        </div>
      )}

      <Castle
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        secretPokemon={secretPokemon}
        onSendOutside={handleSendOutside}
      />
    </div>
  );
}
