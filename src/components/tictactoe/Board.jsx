import React from "react";
import Cell from "./Cell";
//import { calculateWinner } from "../../helper";

const Board = (props) => {
  //   const cells = [null, null, null, "X", "X", "X", null, null, null];
  //   console.log(calculateWinner(cells));

  return (
    <div className="game-board">
      {props.cells.map((item, index) => (
        <Cell
          key={index}
          value={item}
          className = {item !== null && item === "X" ? "text-blue" : item !== null && item === "O" ? "text-red" : ""}
          onClick={() => props.onClick(index)}
        ></Cell>
      ))}
    </div>
  );
};

export default Board;
