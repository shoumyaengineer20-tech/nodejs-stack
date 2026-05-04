import React, { useState, useCallback } from "react";
import Child from "./Child";

const Parent = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Memoized function
  const handleClick = useCallback(() => {
    console.log("Button clicked from child");
  }, []); // no dependencies → function stays the same

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something"
      />

      <Child onClick={handleClick} />
    </div>
  );
};

export default Parent;