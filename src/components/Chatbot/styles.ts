/**
 * @file Estilos para o componente controlador do Chatbot.
 * @summary Define a aparência do botão de ação flutuante e do container do iframe.
 * @author C&B Engenharia de Software
 */
import styled from 'styled-components';

/**
 * O botão flutuante principal. Ele permanece visível para abrir e fechar o chat.
 * O ícone dentro dele mudará com base no estado do chat.
 */
export const ToggleChatButton = styled.button`
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 2001; /* Z-index mais alto para ficar sobre o iframe */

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
  transition: transform 0.3s, background-color 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`;

/**
 * O container do Iframe que abriga a aplicação do chat.
 * Sua visibilidade e animação são controladas pela prop 'isOpen'.
 */
export const ChatIframe = styled.iframe<{ isOpen: boolean }>`
  /* Animação para abrir e fechar */
  opacity: ${props => (props.isOpen ? '1' : '0')};
  transform: ${props => (props.isOpen ? 'scale(1)' : 'scale(0.95)')};
  visibility: ${props => (props.isOpen ? 'visible' : 'hidden')};
  pointer-events: ${props => (props.isOpen ? 'auto' : 'none')};
  transition: all 0.3s ease-in-out;
  transform-origin: bottom right;

  /* Posicionamento e aparência */
  position: fixed;
  bottom: 7.5rem; /* Posicionado acima do botão */
  right: 1.5rem;
  z-index: 2000;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 0.75rem;
  width: 24rem;
  max-width: calc(100vw - 2rem);
  height: 65vh;
  max-height: 550px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  background-color: #f9fafb; /* Cor de fundo enquanto o iframe carrega */
`;