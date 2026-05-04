import React from "react";
import styled from "styled-components";

// Styled container
const Page = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f4f6f8;
`;

// Styled button
const Button = styled.button`
  background-color: #4f46e5;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background-color: #3730a3;
  }

  &:active {
    transform: scale(0.98);
  }
`;

const App = () => {
  return (
    <Page>
      <Button>Click Me</Button>
    </Page>
  );
};

export default App;