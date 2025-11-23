/**
 * @file Contém os componentes estilizados para a interface principal do Chatbot.
 * @summary Define a aparência do chat que será renderizado dentro do iframe,
 * incluindo cabeçalho, área de mensagens e formulário.
 * @author C&B Engenharia de Software
 */
import styled, { keyframes } from 'styled-components';

export const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh; /* Ocupa 100% da altura do viewport do iframe */
  background-color: white;
  font-family: 'Roboto', sans-serif;
`;

export const ChatHeader = styled.div`
  background-color: #003366;
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  
  h3 { font-weight: bold; font-size: 1.125rem; margin: 0; }
  p { font-size: 0.875rem; color: #dbeafe; margin: 0; }
  button {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 0;
    line-height: 0;
  }
`;

export const MessagesContainer = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;
  overscroll-behavior: contain;
`;

export const Message = styled.div<{ sender: 'user' | 'model' }>`
  max-width: 80%;
  margin-bottom: 1rem;
  align-self: ${props => (props.sender === 'user' ? 'flex-end' : 'flex-start')};

  & > div {
    padding: 0.75rem 1rem;
    border-radius: 1rem;
    line-height: 1.5;
    word-wrap: break-word;
    background-color: ${props => (props.sender === 'user' ? '#2563eb' : '#e5e7eb')};
    color: ${props => (props.sender === 'user' ? 'white' : '#1f2937')};
    border-bottom-left-radius: ${props => (props.sender === 'model' ? '0.25rem' : '1rem')};
    border-bottom-right-radius: ${props => (props.sender === 'user' ? '0.25rem' : '1rem')};
  }
`;

export const FormContainer = styled.div`
  padding: 1rem;
  background-color: white;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;

  form { display: flex; align-items: center; }
  input {
    flex: 1;
    padding: 0.5rem 1rem;
    border: 1px solid #d1d5db;
    border-radius: 9999px;
    outline: none;
    font-size: 1rem;
    &:focus { border-color: #2563eb; }
  }
  button {
    margin-left: 0.75rem;
    background-color: #2563eb;
    color: white;
    padding: 0.5rem;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    &:hover { background-color: #1d4ed8; }
    &:disabled { background-color: #9ca3af; cursor: not-allowed; }
  }
`;

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1.0); }
`;

export const TypingIndicator = styled.div`
  display: flex;
  align-items: center;
  
  span {
    height: 8px;
    width: 8px;
    background-color: #9ca3af;
    border-radius: 50%;
    margin: 0 2px;
    animation: ${bounce} 1.4s infinite ease-in-out both;
  }
  span:nth-of-type(2) { animation-delay: -0.32s; }
  span:nth-of-type(3) { animation-delay: -0.16s; }
`;