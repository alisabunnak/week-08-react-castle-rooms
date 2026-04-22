import Tower from "./02_Tower";

export default function Castle({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-red-500 w-[90%] ">
      <h1>Castle</h1>
      <Tower question={question} answer={answer} handleAnswer={handleAnswer} secretPokemon={secretPokemon} onSendOutside={onSendOutside} />
    </div>
  );
}
