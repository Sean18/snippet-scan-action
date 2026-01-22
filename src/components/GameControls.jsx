import React from 'react';

/**
 * GameControls component provides game control buttons
 * @param {Object} props - Component props
 * @param {Function} props.onReset - Function to call when reset button is clicked
 * @param {boolean} props.gameActive - Whether the game is currently active
 * @returns {JSX.Element} GameControls component
 */
const GameControls = ({ onReset, gameActive }) => {
  return (
    <div className="game-controls">
      <button 
        className="reset-button"
        onClick={onReset}
        aria-label="Reset game"
      >
        🔄 New Game
      </button>
    </div>
  );
};

export default GameControls;