import React from 'react';
import ReactDOM from 'react-dom/client';
import ChatInterface from './components/ChatInterface';
import { GlobalStyles } from './styles/GlobalStyes';

ReactDOM.createRoot(document.getElementById('root')!).render(
   <React.StrictMode>
      <GlobalStyles />
      <ChatInterface />
   </React.StrictMode>,
);
