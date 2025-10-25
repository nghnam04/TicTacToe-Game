import React, { useState } from "react";
import Board from "./Board";
import "./GameStyles.css";
import { calculateWinner } from "../../helper";

const Game = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const winner = calculateWinner(board);

  const handleOnClick = (index) => {
    const boardCopy = [...board];
    if (winner || board[index]) return;
    boardCopy[index] = isXNext ? "X" : "O";
    setIsXNext(!isXNext);
    setBoard(boardCopy);
  };

  const handleResetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div>
      <Board cells={board} onClick={handleOnClick}></Board>
      <div className="game-info">
        {winner
          ? `The winner is ${isXNext ? "O" : "X"}`
          : `Next player is ${isXNext ? "X" : "O"}`}
      </div>
      <button className="reset-button" onClick={handleResetGame}>
        Reset Game
      </button>
    </div>
  );
};

export default Game;
