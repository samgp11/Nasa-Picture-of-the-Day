import React from "react";
import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  border: 6px solid #f3f3f3;
  border-top: 6px solid #60a5fa;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  margin: 3rem auto;
  animation: ${spin} 1s linear infinite;
`;

function Loader() {
  return <Spinner />;
}

export default Loader;