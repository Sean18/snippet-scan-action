import { winPatterns, checkWinner, getAvailableMoves, makeMove } from './gameLogic.js';

/**
 * Find a winning move for the given player
 * @param {Array} board - Current board state
 * @param {string} player - 'X' or 'O'
 * @returns {number|null} - Index of winning move or null if none exists
 */
const findWinningMove = (board, player) => {
  const availableMoves = getAvailableMoves(board);
  
  for (const move of availableMoves) {
    const testBoard = makeMove(board, move, player);
    if (checkWinner(testBoard) === player) {
      return move;
    }
  }
  
  return null;
};

/**
 * Find a move to block the opponent from winning
 * @param {Array} board - Current board state
 * @param {string} opponent - 'X' or 'O'
 * @returns {number|null} - Index of blocking move or null if none needed
 */
const findBlockingMove = (board, opponent) => {
  return findWinningMove(board, opponent);
};

/**
 * Get strategic moves in order of preference
 * @param {Array} board - Current board state
 * @returns {Array} - Array of move indices in order of preference
 */
const getStrategicMoves = (board) => {
  const availableMoves = getAvailableMoves(board);
  const strategicOrder = [];
  
  // Center square (index 4)
  if (availableMoves.includes(4)) {
    strategicOrder.push(4);
  }
  
  // Corner squares (0, 2, 6, 8)
  const corners = [0, 2, 6, 8];
  corners.forEach(corner => {
    if (availableMoves.includes(corner)) {
      strategicOrder.push(corner);
    }
  });
  
  // Edge squares (1, 3, 5, 7)
  const edges = [1, 3, 5, 7];
  edges.forEach(edge => {
    if (availableMoves.includes(edge)) {
      strategicOrder.push(edge);
    }
  });
  
  return strategicOrder;
};

/**
 * Calculate the best move for the AI (medium difficulty)
 * Strategy:
 * 1. Win if possible
 * 2. Block player from winning
 * 3. Take center if available
 * 4. Take corner if available
 * 5. Take any remaining square
 * 
 * @param {Array} board - Current board state
 * @param {string} aiSymbol - AI's symbol ('O')
 * @param {string} playerSymbol - Player's symbol ('X')
 * @returns {number} - Index of the chosen move
 */
export const calculateAIMove = (board, aiSymbol = 'O', playerSymbol = 'X') => {
  // 1. Try to win
  const winningMove = findWinningMove(board, aiSymbol);
  if (winningMove !== null) {
    return winningMove;
  }
  
  // 2. Block player from winning
  const blockingMove = findBlockingMove(board, playerSymbol);
  if (blockingMove !== null) {
    return blockingMove;
  }
  
  // 3. Make strategic move (center, then corners, then edges)
  const strategicMoves = getStrategicMoves(board);
  if (strategicMoves.length > 0) {
    return strategicMoves[0];
  }
  
  // 4. Fallback: take any available move (shouldn't happen with proper logic)
  const availableMoves = getAvailableMoves(board);
  return availableMoves[0];
};

/**
 * Add a small delay to make AI moves feel more natural
 * @param {Array} board - Current board state
 * @param {string} aiSymbol - AI's symbol
 * @param {string} playerSymbol - Player's symbol
 * @returns {Promise<number>} - Promise that resolves to the AI's move
 */
export const getAIMoveWithDelay = (board, aiSymbol = 'O', playerSymbol = 'X') => {
  return new Promise((resolve) => {
    // Add a small delay (500ms) to make the AI feel more natural
    setTimeout(() => {
      const move = calculateAIMove(board, aiSymbol, playerSymbol);
      resolve(move);
    }, 500);
  });
};