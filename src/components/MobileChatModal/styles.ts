/**
 * @file Estilos para o modal de chat em tela cheia para mobile.
 * @summary Define um overlay, um painel de conteúdo com altura de 89%,
 * e um botão de fechar dedicado na base.
 */
import styled from 'styled-components';

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1999;
  
  opacity: ${props => (props.isOpen ? '1' : '0')};
  visibility: ${props => (props.isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;
`;

export const ModalContent = styled.div<{ isOpen: boolean }>`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 89%; /* MUDANÇA: Altura ajustada para 89% */
  z-index: 2000;
  
  background-color: white;
  border-top-left-radius: 1rem;
  border-top-right-radius: 1rem;
  box-shadow: 0 -10px 25px -5px rgba(0, 0, 0, 0.1);
  
  display: flex;
  flex-direction: column;

  transition: transform 0.4s ease-in-out;
  transform: ${props => (props.isOpen ? 'translateY(0)' : 'translateY(100%)')};
`;

export const ChatIframe = styled.iframe`
  flex-grow: 1;
  border: none;
  width: 100%;
  /* A altura é herdada do container flex */
  border-top-left-radius: 1rem;
  border-top-right-radius: 1rem;
`;

export const CloseButtonWrapper = styled.div`
  padding: 1rem;
  background-color: #f9fafb;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;
  
  button {
    width: 100%;
    padding: 0.75rem;
    font-size: 1rem;
    font-weight: 500;
    color: #4b5563;
    background-color: #e5e7eb;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: #d1d5db;
    }
  }
`;