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
import { Timer } from "./common/Timer";
function App() {
  const [difficulty, setDifficulty] = useState<DifficultyType>("easy");
  const [userName, setUserName] = useState<string>("");
  const [quizState, setQuizState] = useState<QuizStateType>("preStart");
  const [score, setScore] = useState<number>(0);
  const [time, setTime] = useState<string>("00:00");

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const renderCount = useRef(0);
  const timerRef = useRef<Timer>(null);

  const [cardsState, setCardsState] = useState<AnswerState[]>(["", "", "", ""]);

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

  function checkAnswer(index: number) {
    const question = questions[currentQuestion];
    const correct = question.correctAnswer === index;
    if (correct) setScore((prev) => prev + 1);
    timerRef.current?.stopTimer();

    if (index > -1 && index < 4) {
      const state: AnswerState[] = ["", "", "", ""];
      state[index] = "wrong";
      state[question.correctAnswer] = "correct";
      setCardsState(state);
      setTimeout(() => {
        timerRef.current.reset();
        if (currentQuestion == questions.length - 1) setQuizState("finished");
        else setCurrentQuestion((prev) => prev + 1);
        console.log(
          `current Question: ${currentQuestion}  , state ${quizState}`,
        );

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
    console.log(renderCount.current++);
  });

  useEffect(() => {
    if (quizState === "started")
      timerRef.current = new Timer(
        10,
        (newTime: string) => setTime(newTime),
        () => {
          checkAnswer(-1);
        },
      );
    else if (quizState === "finished") {
      timerRef.current.stopTimer();
      timerRef.current.freezeTimer = true;
    }
  }, [quizState]);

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
            <div id="timer">{time}</div>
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
                />
              ))}
            </div>
          </div>
        </>
      )}

      {quizState === "finished" && (
        <Blocker>
          {score}
          <ResultModal />
        </Blocker>
      )}
    </div>
  );
}

export default App;
