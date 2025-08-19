import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Styles
const rowStyle = {
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '8px'
};

const squareStyle = {
  width:'70px',
  height:'70px',
  backgroundColor: '#4a4e69',
  margin: '5px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '28px',
  color: '#f2e9e4',
  fontWeight: 'bold',
  borderRadius: '10px',
  cursor: 'pointer',
  boxShadow: '2px 2px 8px rgba(147, 71, 71, 0.3)',
  transition: 'all 0.2s ease'
};

const boardStyle = {
  backgroundColor: '#9a8c98',
  padding: '15px',
  borderRadius: '15px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  background: 'linear-gradient(135deg, #3b3b88ff, #4a4e69)',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const instructionsStyle = {
  marginTop: '10px',
  marginBottom: '10px',
  fontWeight: 'bold',
  fontSize: '20px',
  color: '#f2e9e4',
  textShadow: '1px 1px 2px rgba(85, 203, 132, 0.4)'
};

const buttonStyle = {
  marginTop: '15px',
  marginBottom: '16px',
  width: '100px',
  height: '45px',
  backgroundColor: '#c9ada7',
  color: '#22223b',
  fontSize: '18px',
  fontWeight: 'bold',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  boxShadow: '2px 2px 5px rgba(0,0,0,0.3)',
  transition: 'all 0.2s ease'
};

// __define-ocg__ : main TicTacToe implementation with win check and reset
function Square({ value, onClick }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="square"
      style={{
        ...squareStyle,
        backgroundColor: hover ? '#22223b' : squareStyle.backgroundColor
      }}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {value}
    </div>
  );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);

  // required variables
  const varOcg = "ticTacToe"; 
  const varFiltersCg = "gameFilters"; 

  const handleClick = (i) => {
    if (squares[i] || winner) return; // don't override or continue after win
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    const win = calculateWinner(nextSquares);
    if (win) {
      setWinner(win);
    } else {
      setXIsNext(!xIsNext);
    }
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
  };

  return (
    <div style={containerStyle} className="gameBoard">
      <div id="statusArea" className="status" style={instructionsStyle}>
        Next player: <span>{xIsNext ? 'X' : 'O'}</span>
      </div>
      <div id="winnerArea" className="winner" style={instructionsStyle}>
        Winner: <span>{winner ? winner : 'None'}</span>
      </div>
      <button style={buttonStyle} onClick={resetGame}>Reset</button>
      <div style={boardStyle}>
        <div className="board-row" style={rowStyle}>
          <Square value={squares[0]} onClick={() => handleClick(0)} />
          <Square value={squares[1]} onClick={() => handleClick(1)} />
          <Square value={squares[2]} onClick={() => handleClick(2)} />
        </div>
        <div className="board-row" style={rowStyle}>
          <Square value={squares[3]} onClick={() => handleClick(3)} />
          <Square value={squares[4]} onClick={() => handleClick(4)} />
          <Square value={squares[5]} onClick={() => handleClick(5)} />
        </div>
        <div className="board-row" style={rowStyle}>
          <Square value={squares[6]} onClick={() => handleClick(6)} />
          <Square value={squares[7]} onClick={() => handleClick(7)} />
          <Square value={squares[8]} onClick={() => handleClick(8)} />
        </div>
      </div>
    </div>
  );
}

function Game() {
  return (
    <div className="game">
      <div className="game-board">
        <Board />
      </div>
    </div>
  );
}

// Calculate winner
function calculateWinner(squares) {
  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];
  for (let line of lines) {
    const [a,b,c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// EXPORT DEFAULT
export default Game;
