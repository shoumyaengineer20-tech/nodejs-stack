import React, { useState, CSSProperties } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h2>Counter App</h2>

      <p style={styles.count}>{count}</p>

      <div style={styles.buttonGroup}>
        <button onClick={decrement} style={styles.button}>-</button>
        <button onClick={increment} style={styles.button}>+</button>
      </div>

      <button onClick={reset} style={styles.resetButton}>
        Reset
      </button>
    </div>
  );
};

const styles: { [key: string]: CSSProperties } = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  count: {
    fontSize: "40px",
    margin: "20px 0",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "15px",
  },
  button: {
    fontSize: "20px",
    padding: "10px 20px",
    cursor: "pointer",
  },
  resetButton: {
    padding: "8px 16px",
    cursor: "pointer",
  },
};

export default Counter;