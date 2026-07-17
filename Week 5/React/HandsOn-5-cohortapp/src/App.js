import React from 'react';
import CohortDetails from './CohortDetails';
function App() {
  return (
    <div>
      <CohortDetails status="ongoing" details="Cohort A - Ongoing" />
      <CohortDetails status="completed" details="Cohort B - Completed" />
    </div>
  );
}
export default App;
