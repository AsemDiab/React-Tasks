import "./styles/App.css";
import ResultModal from "./components/ResultModal";
import { useEffect, useState } from "react";
import {
  type Question,
  type DifficultyType,
  type QuizStateType,
  type AnswerState,
} from "./global/types";
import { formatTime, shuffleQuestions } from "./common/Utils";
import {
  EASY,
  FINISHED,
  PRESTART,
  QUESTIONS,
  STARTED,
} from "./global/constants";
import Card from "./components/Card";
import StartModal from "./components/StartModal";

function App() {
  const [difficulty, setDifficulty] = useState<DifficultyType>(EASY);
  const [userName, setUserName] = useState<string>("");
  const [quizState, setQuizState] = useState<QuizStateType>(PRESTART);
  const [score, setScore] = useState<number>(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [cardsState, setCardsState] = useState<AnswerState[]>(["", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(10);

  function reset() {
    setQuizState(PRESTART);
    setScore(0);
    setCurrentQuestion(0);
    setTimeLeft(10);
    setCardsState(["", "", "", ""]);
  }

  function onStart(data: { difficulty: DifficultyType; name: string }) {
    const { name, difficulty } = data;
    setDifficulty(difficulty);
    setUserName(name);
    setQuizState(STARTED);

    setQuestions(shuffleQuestions(QUESTIONS[difficulty]));

    setCurrentQuestion(0);
    setCardsState(["", "", "", ""]);
  }

  function checkAnswer(index: number) {
    const question = questions[currentQuestion];
    const correct = question.correctAnswer === index;
    if (correct) setScore((prev) => prev + 1);

    setIsTimerPaused(true);
    if (index > -1 && index < 4) {
      const state: AnswerState[] = ["", "", "", ""];
      state[index] = "wrong";
      state[question.correctAnswer] = "correct";
      setCardsState(state);
      setTimeout(() => {
        if (currentQuestion == questions.length - 1) setQuizState(FINISHED);
        else setCurrentQuestion((prev) => prev + 1);

        setCardsState(["", "", "", ""]);
        setIsTimerPaused(false);
      }, 2000);
    } else {
      setCurrentQuestion((prev) => {
        if (prev == questions.length - 1) {
          setQuizState(FINISHED);
          return prev;
        }
        return prev + 1;
      });
      setIsTimerPaused(false);
    }
  }

  //timer
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  useEffect(() => {
    let interval: number;
    function setTime() {
      setTimeLeft(10);
    }
    setTime();
    if (quizState === STARTED && !isTimerPaused)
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
  }, [currentQuestion, quizState, isTimerPaused]);

  return (
    <div className="app">
      {quizState === PRESTART && (
        <StartModal onStart={onStart} username={userName} />
      )}

      {quizState === STARTED && currentQuestion < questions.length && (
        <>
          <div className="header">
            <div className="title">Quiz App</div>
            <div id="timer">{formatTime(timeLeft)}</div>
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
                  onClick={() => checkAnswer(index)}
                  state={cardsState[index]}
                  key={`answer-${index}`}
                  disabled={cardsState.includes("correct")}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {quizState === FINISHED && (
        <ResultModal
          name={userName}
          score={score / questions.length}
          difficulty={difficulty}
          onReplay={reset}
          totalQuestion={questions.length}
        />
      )}
    </div>
  );
}

export default App;
