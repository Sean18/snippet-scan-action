import React from 'react';
import Square from './Square.jsx';
import '../styles/GameBoard.css';

/**
 * GameBoard component renders the 3x3 tic-tac-toe grid
 * @param {Object} props - Component props
 * @param {Array} props.board - Array of 9 elements representing the game board
 * @param {Function} props.onSquareClick - Function to call when a square is clicked
 * @param {boolean} props.gameActive - Whether the game is currently active
 * @returns {JSX.Element} GameBoard component
 */
const GameBoard = ({ board, onSquareClick, gameActive }) => {
  const renderSquare = (index) => {
    return (
      <Square
        key={index}
        value={board[index]}
        onClick={() => onSquareClick(index)}
        disabled={!gameActive}
      />
    );
  };

  return (
    <div className="game-board">
      {Array.from({ length: 9 }, (_, index) => renderSquare(index))}
    </div>
  );
};

export default GameBoard;