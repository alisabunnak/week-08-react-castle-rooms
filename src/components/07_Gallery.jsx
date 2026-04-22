import Nook from "./08_Nook";

export default function Gallery({ question, answer, handleAnswer, secretPokemon, onSendOutside }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-blue-600 w-[90%]">
      <h1>Gallery</h1>
      {question ? question : "Waiting for the question..."}
      <Nook question={question} answer={answer} handleAnswer={handleAnswer} secretPokemon={secretPokemon} onSendOutside={onSendOutside} />
    </div>
  );
}
