import React from "react";
import styled from "styled-components";

const ErrorDiv = styled.div`
  color: #f87171;
  background-color: #1f2937;
  padding: 1rem;
  border-radius: 8px;
  margin: 2rem;
  text-align: center;
`;

function ErrorMessage({ message }) {
  return <ErrorDiv> {message}</ErrorDiv>;
}

export default ErrorMessage;