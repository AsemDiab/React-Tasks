export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = array;

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function reshape<T>(list: T[], row: number, col: number) {
  const cardMap: T[][] = [];

  for (let i = 0; i < row; i++) {
    const rowCard = [];
    for (let j = 0; j < col; j++) {
      rowCard.push(list[i * col + j]);
    }
    cardMap.push(rowCard);
  }
  return cardMap;
}

export function flatten<T>(matrix: T[][]): T[] {
  const list: T[] = [];

  matrix.map((rowContent) => rowContent.map((item) => list.push(item)));
  return list;
}


