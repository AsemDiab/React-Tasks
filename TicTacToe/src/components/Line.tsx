import React, { useEffect, useRef } from 'react';
import type { LineProp } from '../global/types';

export default function Line({ left, top, angle, width, gameState }: LineProp) {
  const LineRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (LineRef.current) {
      LineRef.current.style.setProperty('--left', `${left}px`);
      LineRef.current.style.setProperty('--top', `${top}px`);
      LineRef.current.style.setProperty('--angle', `${angle}deg`);
      LineRef.current.style.setProperty('--width', `${width}px`);
    }
  }, [left, top, angle, width]);
  return <div id="storke-line" ref={LineRef}></div>;
}
