import SecretRoom from "./09_SecretRoom";

export default function Nook({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-purple-500 w-[90%]">
      <h1>Nook</h1>
      {question ? question : "Waiting for the question..."}
      <SecretRoom
        question={question}
        answer={answer}
        handleAnswer={handleAnswer}
        secretPokemon={secretPokemon}
        onSendOutside={onSendOutside}
      />
    </div>
  );
}
