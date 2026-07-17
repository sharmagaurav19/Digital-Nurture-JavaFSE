import React from 'react';
const ListofPlayers = () => {
  const players = [
    { name: 'Player1', score: 80 }, { name: 'Player2', score: 65 },
    { name: 'Player3', score: 90 }, { name: 'Player4', score: 55 },
    { name: 'Player5', score: 75 }, { name: 'Player6', score: 40 },
    { name: 'Player7', score: 100 }, { name: 'Player8', score: 68 },
    { name: 'Player9', score: 85 }, { name: 'Player10', score: 60 },
    { name: 'Player11', score: 95 }
  ];
  const filtered = players.filter(p => p.score < 70);
  return (
    <div>
      <h3>Players with scores below 70</h3>
      <ul>{filtered.map(p => <li key={p.name}>{p.name}: {p.score}</li>)}</ul>
    </div>
  );
};
export default ListofPlayers;
