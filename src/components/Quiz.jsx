import { useState } from "react";

const questions = [
  {
    question: "What is React?",
    options: [
      "A JavaScript library",
      "A database",
      "A framework",
      "A programming language",
    ],
    answer: "A JavaScript library",
  },

  {
    question: "Which hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },

  {
    question: "React is developed by?",
    options: ["Google", "MicoselectedOptionft", "Facebook", "Amazon"],
    answer: "Facebook",
  },
];

const Quiz = () => {
  const [currentQuestion, setcurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setselectedOption] = useState("");
  const [shoeResult, setshoeResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setselectedOption("");

    if (currentQuestion + 1 < questions.length) {
      setcurrentQuestion(currentQuestion + 1);
    } else {
      setshoeResult(true);
    }
  };

  return (
    <div className="quiz">
      {shoeResult ? (
        <div className="result">
          <h2>Quiz Finished 🎉</h2>

          <p>
            Your Score: {score} / {questions.length}
          </p>
        </div>
      ) : (
        <>
          <h3>
            Question{currentQuestion + 1} of {questions.length}
          </h3>

          <h2>{questions[currentQuestion].question}</h2>

          <div className="options">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className={selectedOption === option ? "selected" : ""}
                onClick={() => setselectedOption(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            className="next-btn"
            onClick={handleNext}
            disabled={!selectedOption}
          >
            Next
          </button>
        </>
      )}
    </div>
  );
};

export default Quiz;
