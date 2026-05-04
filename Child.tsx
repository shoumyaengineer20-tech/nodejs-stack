import React from "react";

interface ChildProps {
  onClick: () => void;
}

const Child = React.memo(({ onClick }: ChildProps) => {
  console.log("Child rendered");

  return (
    <div>
      <button onClick={onClick}>Click Child Button</button>
    </div>
  );
});

export default Child;