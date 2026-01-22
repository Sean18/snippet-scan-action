import React from 'react';
import '../styles/Square.css';

/**
 * Square component represents an individual cell in the tic-tac-toe grid
 * @param {Object} props - Component props
 * @param {string|null} props.value - The value to display ('X', 'O', or null)
 * @param {Function} props.onClick - Function to call when square is clicked
 * @param {boolean} props.disabled - Whether the square is disabled
 * @returns {JSX.Element} Square component
 */
const Square = ({ value, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !value) {
      onClick();
    }
  };

  return (
    <button
      className={`square ${value ? 'filled' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      disabled={disabled || value !== null}
      aria-label={value ? `Square filled with ${value}` : 'Empty square'}
      style={{
        color: value === 'X' ? '#007bff' : value === 'O' ? '#dc3545' : 'inherit'
      }}
    >
      {value}
    </button>
  );
};

export default Square;