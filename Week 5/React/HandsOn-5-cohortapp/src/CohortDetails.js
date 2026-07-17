import React from 'react';
import styles from './CohortDetails.module.css';
const CohortDetails = ({ status, details }) => {
  const headerColor = status === 'ongoing' ? 'green' : 'blue';
  return (
    <div className={styles.box}>
      <h3 style={{ color: headerColor }}>Cohort Status: {status}</h3>
      <dl>
        <dt>Details</dt>
        <dd>{details}</dd>
      </dl>
    </div>
  );
};
export default CohortDetails;
