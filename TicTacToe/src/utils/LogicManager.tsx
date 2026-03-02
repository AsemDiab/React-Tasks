export type Move = {
  row: number;
  col: number;
  player: string;
};
export type GameStatus = "playing" | "X wins" | "O wins" | "draw";
class Player {
  name: string;
  symbol: string;
  score: number = 0;
  constructor(name: string, symbol: string) {
    this.name = name;
    this.symbol = symbol;
  }
}

const player1 = new Player("Player 1", "X");
const player2 = new Player("Player 2", "O");
class LogicManager {
  public board: string[][];
  public winningCells: [number, number][] = [];
  public gameState: GameStatus = "playing";
  public currentPlayer: string = "X";
  private turns: number = 0;
  private static instance: LogicManager | null = null;
  UpdateBoard:(newBoard:string[][])=>void
  UpdateState:(newState:GameStatus)=>void
  setWinningCells:(newWinningCells:[number,number][])=>void
  setPlayer1Score:(newScore:number)=>void;
  setPlayer2Score:(newScore:number)=>void;
  private constructor() {
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.UpdateBoard=()=>{}
    this.UpdateState=()=>{}
    this.setWinningCells=()=>{}
    this.setPlayer1Score=(newScor:number)=>{};
    this.setPlayer2Score=(newScor:number)=>{};
  }

  static createNewGame(): LogicManager {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new LogicManager();
    return this.instance;
  }

  reset() {
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.gameState = "playing";
    this.winningCells = [];
    this.currentPlayer = "X";
    this.turns = 0;
    this.setWinningCells([])
    this.UpdateState(this.gameState)
    this.UpdateBoard(this.board)

  }
  checkWinner(lastMove: Move): boolean {
    // Check rows
    if (this.board[lastMove.row].every((cell) => cell === lastMove.player)) {
      for (let colIndex = 0; colIndex < 3; colIndex++)
        this.winningCells.push([lastMove.row, colIndex]);
      
      this.setWinningCells(this.winningCells)
      return true;
    }

    if (this.board.every((row) => row[lastMove.col] === lastMove.player)) {
      for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
        this.winningCells.push([rowIndex, lastMove.col]);
      }

      this.setWinningCells(this.winningCells)
      return true;
    }

    if (
      lastMove.row === lastMove.col &&
      this.board[0][0] === lastMove.player &&
      this.board[1][1] === lastMove.player &&
      this.board[2][2] === lastMove.player
    ) {
      this.board.forEach((_, index) => {
        this.winningCells.push([index, index]);
      
      this.setWinningCells(this.winningCells)});
      return true;
    }

    if (
      lastMove.row + lastMove.col === 2 &&
      this.board[0][2] === lastMove.player &&
      this.board[1][1] === lastMove.player &&
      this.board[2][0] === lastMove.player
    ) {
      this.board.forEach((_, index) => {
        this.winningCells.push([index, 2 - index]);
      });

      this.setWinningCells(this.winningCells)
      return true;
    }

    return false;
  }

  incrementTurn() {
    this.turns++;
    if (this.turns === 9 && this.gameState === "playing") {
      this.gameState = "draw";
    }
  }

  getTurns() {
    return this.turns;
  }

  getCurrentPlayer() {
    return this.currentPlayer;
  }

  makeMove(row:number,col:number){
    if (this.gameState !== "playing") return;
    if (this.board[row][col] !== "") return;
    this.board[row][col]=this.currentPlayer
    this.incrementTurn()

    
    const move: Move = {
            row,
            col,
            player: this.currentPlayer,
          };


          if(this.checkWinner(move)){
            this.gameState =
              this.currentPlayer === "X" ? "X wins" : "O wins";
              switch(this.currentPlayer){
                case "X":
                player1.score++  
                this.setPlayer1Score(player1.score);
                break;
                case "O":
                player2.score++  
                this.setPlayer2Score(player2.score);
                break;
              }

          }
          else{
            
            logicManager.currentPlayer =
              logicManager.currentPlayer === "X" ? "O" : "X";
          }

           if (
            this.turns === 9 &&
            this.gameState === "playing"
          ) {
            this.gameState = "draw";
          }

          this.UpdateState(this.gameState)

    this.UpdateBoard(structuredClone(this.board))
    
    
  }
}


const logicManager=LogicManager.createNewGame()

export default logicManager