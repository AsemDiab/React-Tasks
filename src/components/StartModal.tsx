import React, { useState, type FormEvent } from "react";
import type { DifficultyType, StartModalProp } from "../global/types";
import { EASY, HARD, MEDIUM } from "../global/constants";

export default function StartModal({ onStart, username }: StartModalProp) {
  const [name, setName] = useState<string>(username);
  const [difficulty, setDifficulty] = useState<string>(EASY);
  function submitHandler(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onStart({ name, difficulty: difficulty as DifficultyType });
  }

  return (
    <form onSubmit={submitHandler} className="StartModal modal">
      <div className="inputField">
        <label htmlFor="username">Name</label>
        <input
          type="text"
          name="username"
          className="username"
          required
          defaultValue={username}
          onBlur={(e) => setName(e.target.value)}
        />
      </div>

      <select
        className="difficulty"
        name="difficulty"
        defaultValue={EASY}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value={EASY}>easy</option>
        <option value={MEDIUM}>medium</option>
        <option value={HARD}>hard</option>
      </select>

      <button className="StartButton button">Start Quiz</button>
    </form>
  );
}
