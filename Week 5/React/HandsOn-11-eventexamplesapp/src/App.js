import React, { useState } from 'react';
import CurrencyConvertor from './CurrencyConvertor';
function App() {
  const [counter, setCounter] = useState(0);
  const handleIncrement = () => {
    setCounter(c => c + 1);
    console.log('Say Hello: Static Message');
  };
  const handleSayWelcome = (msg) => alert(msg);
  const onPress = () => alert('I was clicked');
  return (
    <div>
      <h2>Counter: {counter}</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={() => setCounter(c => c - 1)}>Decrement</button>
      <button onClick={() => handleSayWelcome('welcome')}>Say Welcome</button>
      <button onClick={onPress}>OnPress</button>
      <CurrencyConvertor />
    </div>
  );
}
export default App;
