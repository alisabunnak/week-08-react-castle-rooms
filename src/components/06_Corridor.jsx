import Gallery from "./07_Gallery";

export default function Corridor({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-blue-500 w-[90%]">
      <h1>Corridor</h1>
      {question ? question : "Waiting for the question..."}
      <Gallery
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        secretPokemon={secretPokemon}
        onSendOutside={onSendOutside}
      />
    </div>
  );
}
