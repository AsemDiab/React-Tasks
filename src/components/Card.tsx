import React from "react";
import type { CardProp } from "../global/types";

export default function Card({ content, onClick, state, disabled }: CardProp) {
  return (
    <button
      disabled={disabled}
      className={`answerCard ${state}`}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
