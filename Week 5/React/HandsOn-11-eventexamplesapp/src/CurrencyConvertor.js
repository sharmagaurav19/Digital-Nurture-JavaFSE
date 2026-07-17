import React, { useState } from 'react';
const CurrencyConvertor = () => {
  const [inr, setInr] = useState(0);
  const [euro, setEuro] = useState(0);
  const handleSubmit = () => setEuro(inr * 0.011);
  return (
    <div>
      <h3>Currency Convertor</h3>
      <input type="number" value={inr} onChange={e => setInr(e.target.value)} placeholder="INR" />
      <button onClick={handleSubmit}>Convert</button>
      <p>Euro: {euro}</p>
    </div>
  );
};
export default CurrencyConvertor;
