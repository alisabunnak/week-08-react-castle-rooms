export default function SecretRoom({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-pink-500 w-[90%]">
      <h1>Secret Room</h1>
      <p>
        Message from outside
        <span> {question ? question : "Waiting for the question..."}</span>
      </p>
      <textarea
        value={answer}
        onChange={handleAnswer}
        className="bg-white text-black rounded px-2 py-1"
        placeholder="Type your message here..."
      />
      <p>
        Reply to outside
        <span> {answer ? answer : "Waiting for a reply..."}</span>
      </p>

      {secretPokemon && (
        <div className="flex flex-col items-center gap-2 p-4 border-2 border-yellow-400 rounded-xl bg-gray-900 w-64 mt-4">
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${secretPokemon.id}.png`}
            alt={secretPokemon.name}
            className="w-28 h-28 object-contain"
          />
          <p className="text-yellow-300 text-xl font-bold">{secretPokemon.name}</p>
          <p className="text-green-300 text-sm">is here to help you!</p>
          <button
            onClick={onSendOutside}
            className="mt-2 px-4 py-2 bg-yellow-400 text-black font-bold rounded hover:bg-yellow-300"
          >
            Send to Outside
          </button>
        </div>
      )}
    </div>
  );
}
