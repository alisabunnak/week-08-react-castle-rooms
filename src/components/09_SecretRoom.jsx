export default function SecretRoom({ question, answer, handleAnswer }) {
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
    </div>
  );
}
