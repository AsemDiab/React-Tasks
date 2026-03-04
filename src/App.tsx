import "./styles/App.css";
import FlippingContainer from "./components/FlippingContainer";
import type { CardEntity, CardPosition } from "./global/types";
import { useEffect, useRef, useState } from "react";
import { shuffleArray, flatten, reshape } from "./common/ListUtils";
import { initialCards } from "./global/constants";

function App() {
  const [cards, setCards] = useState<CardEntity[][]>(
    reshape(shuffleArray(flatten(initialCards)), 4, 4),
  );
  const [foundedPair, setFoundedPair] = useState<number>(0);
  const [pendingCards, setPendingCards] = useState<CardPosition[]>([]);
  const TimeOutRef = useRef(0);

  function HideBackFace(pendingCards: CardPosition[]) {
    return cards.map((rowContent: CardEntity[], rowIndex: number) => {
      return rowContent.map((cardEntity: CardEntity, colIndex: number) => {
        const shouldHide = pendingCards.some(
          (cardPosition) =>
            cardPosition.row === rowIndex && cardPosition.col === colIndex,
        );
        return shouldHide
          ? { ...cardEntity, isBackVisible: false }
          : cardEntity;
      });
    });
  }

  function toggleFace(row: number, col: number) {
    if (pendingCards.length > 1 || cards[row][col].isBackVisible) return cards;

    setPendingCards((prev) => [...prev, { row, col }]);

    return cards.map((rowContent: CardEntity[], rowIndex: number) => {
      if (row == rowIndex) {
        return rowContent.map((cardEntity: CardEntity, colIndex: number) =>
          col == colIndex ? { ...cardEntity, isBackVisible: true } : cardEntity,
        );
      }
      return [...rowContent];
    });
  }

  function reset() {
    setCards(reshape(shuffleArray(flatten(initialCards)), 4, 4));
    setFoundedPair(0);
    setPendingCards([]);
  }

  useEffect(() => {
    function isPair(pendingCards: CardPosition[]) {
      if (TimeOutRef.current) {
        clearTimeout(TimeOutRef.current);
        TimeOutRef.current = 0;
      }
      TimeOutRef.current = setTimeout(() => {
        setCards(HideBackFace(pendingCards));
        setPendingCards([]);
      }, 1500);
      const [card1, card2] = pendingCards.map(
        (cardPosition) => cards[cardPosition.row][cardPosition.col],
      );

      if (card1.contentIndex == card2.contentIndex) {
        if (TimeOutRef.current) {
          clearTimeout(TimeOutRef.current);
          TimeOutRef.current = 0;
        }
        setPendingCards([]);
        setFoundedPair((prev) => prev + 1);
      }
    }
    if (pendingCards.length > 1) {
      isPair(pendingCards);
    }
  }, [pendingCards]);
  return (
    <div className="GameContainer">
      <div className="TitleContainer">
        <h1 className="GameTitle">
          {" "}
          {foundedPair == 8 ? "You won!!!" : "Two Pair"}{" "}
        </h1>
        <button id="resetButton" onClick={reset}>
          Reset Game
        </button>
      </div>
      <div className="GameBoard">
        {cards.map((rowContent, rowIndex) =>
          rowContent.map((cardValue: CardEntity, colIndex: number) => (
            <FlippingContainer
              key={`FlippingContainer_${rowIndex * 4 + colIndex + 1}`}
              isBackVisible={cardValue.isBackVisible}
              toggleFace={() => setCards(toggleFace(rowIndex, colIndex))}
            >
              <div className="card">
                <div className="FrontSide">{rowIndex * 4 + colIndex + 1}</div>
                <div
                  className="BackSide"
                  style={{
                    backgroundImage: `url("/CardContents/dragon_${cardValue.contentIndex}.jpg")`,
                  }}
                ></div>
              </div>
            </FlippingContainer>
          )),
        )}
      </div>
    </div>
  );
}

export default App;
