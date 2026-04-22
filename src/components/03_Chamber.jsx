import Room from "./04_Room";

export default function Chamber({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-yellow-500 w-[90%]">
      <h1>Chamber</h1>
      {question ? question : "Waiting for the question..."}
      <Room question={question} answer={answer} handleAnswer={handleAnswer} secretPokemon={secretPokemon} onSendOutside={onSendOutside} />
    </div>
  );
}
