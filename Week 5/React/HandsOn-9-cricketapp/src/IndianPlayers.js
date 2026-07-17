import React from 'react';
const IndianPlayers = () => {
  const T20players = ['T20_1', 'T20_2'];
  const RanjiTrophyPlayers = ['Ranji_1', 'Ranji_2'];
  const merged = [...T20players, ...RanjiTrophyPlayers];
  const oddPlayers = merged.filter((_, i) => i % 2 !== 0);
  const evenPlayers = merged.filter((_, i) => i % 2 === 0);
  return (
    <div>
      <h3>Merged Indian Players</h3>
      <p>Odd Team: {oddPlayers.join(', ')}</p>
      <p>Even Team: {evenPlayers.join(', ')}</p>
    </div>
  );
};
export default IndianPlayers;
