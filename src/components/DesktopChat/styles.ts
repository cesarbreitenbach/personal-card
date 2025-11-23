/**
 * @file Contém todos os componentes estilizados para o Chatbot na versão Desktop.
 * @summary Define a aparência da janela flutuante, o botão de ação e todos os elementos internos do chat.
 * @author C&B Engenharia de Software
 */
import styled, { keyframes } from 'styled-components';

/**
 * O botão flutuante que abre e fecha a janela do chat.
 */
export const OpenChatButton = styled.button`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 2001; /* Z-index alto para ficar sobre a janela do chat */
  
  background-color: #003366;
  color: white;
  width: 5rem;
  height: 5rem;
  border-radius: 9999px;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: scale(1.1);
  }
`;

/**
 * A janela principal do chat para Desktop.
 * É um container de tamanho fixo, posicionado no canto da tela.
 */
export const ChatWindow = styled.div<{ isOpen: boolean }>`
  width: 24rem;
  height: 550px;
  position: fixed;
  bottom: 7.5rem; /* Posicionado acima do botão de abrir */
  right: 1.5rem;
  z-index: 2000;
  max-height: calc(100vh - 9rem);

  background-color: white;
  border-radius: 0.75rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  
  /* Animação para abrir e fechar o chat */
  transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out, visibility 0.3s;
  opacity: ${props => (props.isOpen ? '1' : '0')};
  transform: ${props => (props.isOpen ? 'translateY(0)' : 'translateY(20px)')};
  visibility: ${props => (props.isOpen ? 'visible' : 'hidden')};
  pointer-events: ${props => (props.isOpen ? 'auto' : 'none')};
`;

/**
 * O cabeçalho da janela do chat.
 */
export const ChatHeader = styled.div`
  background-color: #003366;
  color: white;
  padding: 1rem;
  border-top-left-radius: 0.75rem;
  border-top-right-radius: 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;

  h3 { font-weight: bold; font-size: 1.125rem; margin: 0; }
  p { font-size: 0.875rem; color: #dbeafe; margin: 0; }
  button { background: none; border: none; color: white; cursor: pointer; padding: 0; line-height: 0; }
`;

/**
 * O container onde as mensagens são exibidas, com scroll.
 */
export const MessagesContainer = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;
  overscroll-behavior: contain;
`;

/**
 * Representa um balão de mensagem individual (do usuário ou do bot).
 */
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

/**
 * O container do formulário de envio de mensagem.
 */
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
    font-size: 1rem;
    outline: none;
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

/**
 * A animação dos três pontos para o indicador de 'digitando'.
 */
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