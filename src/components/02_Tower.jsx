import Chamber from "./03_Chamber";

export default function Tower({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-orange-500 w-[90%]">
      <h1>Tower</h1>
      {question ? question : "Waiting for the question..."}
      <Chamber
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        secretPokemon={secretPokemon}
        onSendOutside={onSendOutside}
      />
    </div>
  );
}
