import Hall from "./05_Hall";

export default function Room({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-green-500 w-[90%]">
      <h1>Room</h1>
      {question ? question : "Waiting for the question..."}
      <Hall question={question} answer={answer} handleAnswer={handleAnswer} secretPokemon={secretPokemon} onSendOutside={onSendOutside} />
    </div>
  );
}
