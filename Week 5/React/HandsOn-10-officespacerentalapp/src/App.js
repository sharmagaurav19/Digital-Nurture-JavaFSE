import React from 'react';
function App() {
  const officeSpace = [
    { Name: 'Space A', Rent: 50000, Address: 'Address A' },
    { Name: 'Space B', Rent: 70000, Address: 'Address B' }
  ];
  return (
    <div>
      <h1>Office Space Rental</h1>
      <img src="https://via.placeholder.com/150" alt="Office" />
      <ul>
        {officeSpace.map((space, i) => (
          <li key={i}>
            <h2>{space.Name}</h2>
            <p style={{ color: space.Rent < 60000 ? 'red' : 'green' }}>Rent: {space.Rent}</p>
            <p>Address: {space.Address}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
