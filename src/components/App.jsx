import React, { useState, useEffect } from 'react';
import GameBoard from './GameBoard.jsx';
import GameStatus from './GameStatus.jsx';
import GameControls from './GameControls.jsx';
import { checkWinner, isBoardFull, isValidMove, makeMove } from '../utils/gameLogic.js';
import { getAIMoveWithDelay } from '../utils/aiLogic.js';

/**
 * Main App component that manages the tic-tac-toe game state
 */
const App = () => {
  // Game state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'playerWin', 'computerWin', 'draw'
  const [winner, setWinner] = useState(null);
  const [isAIThinking, setIsAIThinking] = useState(false);

  // Player and AI symbols
  const PLAYER_SYMBOL = 'X';
  const AI_SYMBOL = 'O';

  /**
   * Check game state after each move
   */
  const checkGameState = (currentBoard) => {
    const gameWinner = checkWinner(currentBoard);
    
    if (gameWinner === PLAYER_SYMBOL) {
      setGameStatus('playerWin');
      setWinner('player');
      return true;
    } else if (gameWinner === AI_SYMBOL) {
      setGameStatus('computerWin');
      setWinner('computer');
      return true;
    } else if (isBoardFull(currentBoard)) {
      setGameStatus('draw');
      setWinner('draw');
      return true;
    }
    
    return false;
  };

  /**
   * Handle player move
   */
  const handlePlayerMove = (index) => {
    // Prevent moves if game is over, AI is thinking, or it's not player's turn
    if (gameStatus !== 'playing' || isAIThinking || !isPlayerTurn) {
      return;
    }

    // Check if move is valid
    if (!isValidMove(board, index)) {
      return;
    }

    // Make the move
    const newBoard = makeMove(board, index, PLAYER_SYMBOL);
    setBoard(newBoard);

    // Check if game is over
    const gameOver = checkGameState(newBoard);
    if (!gameOver) {
      // Switch to AI turn
      setIsPlayerTurn(false);
    }
  };

  /**
   * Handle AI move
   */
  const handleAIMove = async () => {
    if (gameStatus !== 'playing' || isPlayerTurn) {
      return;
    }

    setIsAIThinking(true);

    try {
      // Get AI move with delay for better UX
      const aiMove = await getAIMoveWithDelay(board, AI_SYMBOL, PLAYER_SYMBOL);
      
      // Make the AI move
      const newBoard = makeMove(board, aiMove, AI_SYMBOL);
      setBoard(newBoard);

      // Check if game is over
      const gameOver = checkGameState(newBoard);
      if (!gameOver) {
        // Switch back to player turn
        setIsPlayerTurn(true);
      }
    } catch (error) {
      console.error('Error making AI move:', error);
      // Fallback: switch back to player turn
      setIsPlayerTurn(true);
    } finally {
      setIsAIThinking(false);
    }
  };

  /**
   * Reset the game
   */
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameStatus('playing');
    setWinner(null);
    setIsAIThinking(false);
  };

  /**
   * Effect to handle AI moves
   */
  useEffect(() => {
    if (!isPlayerTurn && gameStatus === 'playing') {
      handleAIMove();
    }
  }, [isPlayerTurn, gameStatus]);

  // Determine if game is active
  const gameActive = gameStatus === 'playing' && !isAIThinking;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Tic Tac Toe</h1>
        <p>Player vs Computer</p>
      </header>

      <main className="app-main">
        <GameStatus 
          gameStatus={gameStatus}
          isPlayerTurn={isPlayerTurn}
          winner={winner}
        />

        <GameBoard 
          board={board}
          onSquareClick={handlePlayerMove}
          gameActive={gameActive}
        />

        <GameControls 
          onReset={resetGame}
          gameActive={gameActive}
        />

        {isAIThinking && (
          <div className="ai-thinking">
            <p>🤖 Computer is thinking...</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React & Vite</p>
      </footer>
    </div>
  );
};

export default App;