import "./styles/App.css";
import StartModal from "./components/startModal";
import ResultModal from "./components/ResultModal";
import Blocker from "./components/blocker";
import { useEffect, useRef, useState } from "react";
import {
  type Question,
  type DifficultyType,
  type QuizStateType,
  type AnswerState,
} from "./global/types";
import { shuffleArray } from "./common/ListUtils";
import {
  easyQuestions,
  hardQuestions,
  mediumQuestions,
} from "./global/constants";
import Card from "./components/Card";
function throttle(fn, delay) {
  let isThr = false;

  return function (...args) {
    if (!isThr) {
      fn.apply(this, args);
      isThr = true;

      setTimeout(() => {
        isThr = false;
      }, delay);
    }
  };
}

function App() {
  const [difficulty, setDifficulty] = useState<DifficultyType>("easy");
  const [userName, setUserName] = useState<string>("");
  const [quizState, setQuizState] = useState<QuizStateType>("preStart");
  const [score, setScore] = useState<number>(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [cardsState, setCardsState] = useState<AnswerState[]>(["", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(10);
  const [wait, setWait] = useState<boolean>(false);

  function reset() {
    setDifficulty("easy");
    setUserName("");
    setQuizState("preStart");
    setScore(0);
    setCurrentQuestion(0);
    setTimeLeft(10);
    setCardsState(["", "", "", ""]);
  }

  function onStart(data: { difficulty: DifficultyType; name: string }) {
    const { name, difficulty } = data;
    setDifficulty(difficulty);
    setUserName(name);
    setQuizState("started");
    switch (difficulty) {
      case "easy":
        setQuestions(shuffleArray(easyQuestions));
        break;
      case "medium":
        setQuestions(shuffleArray(mediumQuestions));
        break;
      case "hard":
        setQuestions(shuffleArray(hardQuestions));
        break;
    }
    setCurrentQuestion(0);
    setCardsState(["", "", "", ""]);
  }
  const Throtted = throttle(checkAnswer, 2000);

  function checkAnswer(index: number) {
    if (wait) return;

    setWait(true);
    const question = questions[currentQuestion];
    const correct = question.correctAnswer === index;
    if (correct) setScore((prev) => prev + 1);

    if (index > -1 && index < 4) {
      const state: AnswerState[] = ["", "", "", ""];
      state[index] = "wrong";
      state[question.correctAnswer] = "correct";
      setCardsState(state);
      setTimeout(() => {
        if (currentQuestion == questions.length - 1) setQuizState("finished");
        else setCurrentQuestion((prev) => prev + 1);
        console.log(
          `current Question: ${currentQuestion}  , state ${quizState}`,
        );
        setWait(false);
        setCardsState(["", "", "", ""]);
      }, 2000);
    } else {
      setTimeout(() => {
        setCurrentQuestion((prev) => {
          if (prev == questions.length - 1) {
            setQuizState("finished");
            return prev;
          }
          return prev + 1;
        });

        console.log(
          `current Question: ${currentQuestion}  , state ${quizState}`,
        );
      }, 0);
    }
  }

  useEffect(() => {
    let interval: number;
    (() => setTimeLeft(10))();
    if (quizState === "started")
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            checkAnswer(-1);
            return 10;
          }
          return prev - 1;
        });
      }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestion, quizState]);

  return (
    <div className="app">
      {quizState === "preStart" && (
        <Blocker>
          <StartModal onStart={onStart} />
        </Blocker>
      )}

      {quizState === "started" && currentQuestion < questions.length && (
        <>
          <div className="header">
            <div className="title">Quiz App</div>
            <div id="timer">{`${Math.floor(timeLeft / 60)
              .toString()
              .padStart(
                2,
                "0",
              )}:${(timeLeft % 60).toString().padStart(2, "0")}`}</div>
          </div>
          <div className="board">
            <div className="question">
              <h1>{questions[currentQuestion].question}</h1>
              <span>{`${currentQuestion + 1} out of ${questions.length}`}</span>
            </div>
            <div className="answers">
              {questions[currentQuestion].answers.map((answer, index) => (
                <Card
                  content={answer}
                  onClick={() => Throtted(index)}
                  state={cardsState[index]}
                  key={`answer-${index}`}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {quizState === "finished" && (
        <Blocker>
          <ResultModal
            name={userName}
            score={score / questions.length}
            difficulty={difficulty}
            onReplay={reset}
            totalQuestion={questions.length}
          />
        </Blocker>
      )}
    </div>
  );
}

export default App;
