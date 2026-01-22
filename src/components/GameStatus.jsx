import React, { useEffect, useState } from 'react';
import axios from 'axios';

/**
 * GameStatus component displays the current game state
 * @param {Object} props - Component props
 * @param {string} props.gameStatus - Current game status ('playing', 'playerWin', 'computerWin', 'draw')
 * @param {boolean} props.isPlayerTurn - Whether it's currently the player's turn
 * @param {string|null} props.winner - The winner ('player', 'computer', 'draw', or null)
 * @returns {JSX.Element} GameStatus component
 */
const GameStatus = ({ gameStatus, isPlayerTurn, winner, userId }) => {
    const [statistics, setStatistics] = useState(null);

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`/api/stats/${userId}`, {
                    headers: { Authorization: token }
                });
                setStatistics(response.data.statistics);
            } catch (error) {
                console.error('Error fetching statistics:', error);
            }
        };

        if (userId) {
            fetchStatistics();
        }
    }, [userId]);
  const getStatusMessage = () => {
    switch (gameStatus) {
      case 'playerWin':
        return '🎉 You Win!';
      case 'computerWin':
        return '🤖 Computer Wins!';
      case 'draw':
        return '🤝 It\'s a Draw!';
      case 'playing':
        return isPlayerTurn ? '🎯 Your Turn (X)' : '🤖 Computer\'s Turn (O)';
      default:
        return '🎮 Ready to Play!';
    }
  };

  const getStatusClass = () => {
    switch (gameStatus) {
      case 'playerWin':
        return 'status-win';
      case 'computerWin':
        return 'status-lose';
      case 'draw':
        return 'status-draw';
      case 'playing':
        return isPlayerTurn ? 'status-player-turn' : 'status-computer-turn';
      default:
        return 'status-ready';
    }
  };

  return (
    <div className={`game-status ${getStatusClass()}`}>
      <h2>{getStatusMessage()}</h2>
      {statistics && (
        <div className="user-statistics">
          <p>Games Won: {statistics.games_won}</p>
          <p>Games Lost: {statistics.games_lost}</p>
        </div>
      )}
    </div>
  );
};

export default GameStatus;