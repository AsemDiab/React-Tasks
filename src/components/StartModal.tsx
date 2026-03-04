import React, { type FormEvent } from "react";
import type { DifficultyType, StartModalProp } from "../global/types";

export default function StartModal({ onStart }: StartModalProp) {
  function submitHandler(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("username")?.toString() ?? "";
    const difficulty: DifficultyType = (formData
      .get("difficulty")
      ?.toString() ?? "easy") as DifficultyType;
    e.currentTarget.reset();
    onStart({ name, difficulty });
  }
  return (
    <form onSubmit={submitHandler} className="StartModal modal">
      <div className="inputField">
        <label htmlFor="username">Name</label>
        <input type="text" name="username" className="username" />
      </div>

      <select className="difficulty" name="difficulty">
        <option value="easy">easy</option>
        <option value="medium">medium</option>
        <option value="hard">hard</option>
      </select>

      <button className="StartButton button">Start Quiz</button>
    </form>
  );
}
