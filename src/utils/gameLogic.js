// Win patterns for tic-tac-toe
export const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

/**
 * Check if there's a winner on the board
 * @param {Array} board - Array of 9 elements representing the game board
 * @returns {string|null} - 'X', 'O', or null if no winner
 */
export const checkWinner = (board) => {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

/**
 * Check if the board is full (draw condition)
 * @param {Array} board - Array of 9 elements representing the game board
 * @returns {boolean} - True if board is full, false otherwise
 */
export const isBoardFull = (board) => {
  return board.every(square => square !== null);
};

/**
 * Get available moves (empty squares)
 * @param {Array} board - Array of 9 elements representing the game board
 * @returns {Array} - Array of indices of empty squares
 */
export const getAvailableMoves = (board) => {
  return board.map((square, index) => square === null ? index : null)
              .filter(index => index !== null);
};

/**
 * Check if a move is valid
 * @param {Array} board - Array of 9 elements representing the game board
 * @param {number} index - Index of the square to check
 * @returns {boolean} - True if move is valid, false otherwise
 */
export const isValidMove = (board, index) => {
  return index >= 0 && index < 9 && board[index] === null;
};

/**
 * Make a move on the board
 * @param {Array} board - Array of 9 elements representing the game board
 * @param {number} index - Index of the square to place the symbol
 * @param {string} symbol - 'X' or 'O'
 * @returns {Array} - New board with the move applied
 */
export const makeMove = (board, index, symbol) => {
  if (!isValidMove(board, index)) {
    return board;
  }
  const newBoard = [...board];
  newBoard[index] = symbol;
  return newBoard;
};