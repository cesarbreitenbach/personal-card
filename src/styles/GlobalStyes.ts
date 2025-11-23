import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Roboto', sans-serif;
    background-color: #f9fafb; /* Cor bg-gray-50 */
    color: #1f2937; /* Cor text-gray-800 */
  }

  html {
    scroll-behavior: smooth;
  }

  section[id] {
    scroll-margin-top: 150px; 
  }
`;
