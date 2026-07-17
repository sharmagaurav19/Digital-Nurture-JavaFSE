import React, { useState } from 'react';
function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div>
      <button onClick={() => setLoggedIn(!loggedIn)}>{loggedIn ? 'Logout' : 'Login'}</button>
      {loggedIn ? (
        <div>
          <h2>User Page</h2>
          <p>Book your tickets here.</p>
        </div>
      ) : (
        <div>
          <h2>Guest Page</h2>
          <p>Flight details: Flight 101, Flight 202</p>
        </div>
      )}
    </div>
  );
}
export default App;
