import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Arial', sans-serif;
    background-color: #0b0d17;
    color: #fff;
  }

  h2, h3, h4 {
    margin: 0.5rem 0;
  }

  p {
    line-height: 1.5;
  }
`;

export default GlobalStyle;