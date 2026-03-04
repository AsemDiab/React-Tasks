import React from "react";
import type { CardProp } from "../global/types";

export default function Card({ content, onClick, state }: CardProp) {
  return (
    <div className={`answerCard ${state}`} onClick={onClick}>
      {content}
    </div>
  );
}
