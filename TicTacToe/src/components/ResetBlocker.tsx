import React from 'react';

export default function ResetBlocker({ reset }: { reset: () => void }) {
  return (
    <div id="blocker">
      <button id="resetButton" onClick={() => reset()}>
        Reset Game
      </button>
    </div>
  );
}
