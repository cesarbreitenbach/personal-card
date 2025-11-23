/**
 * @file Renderiza a janela do Chatbot para a experiência em Desktop.
 * @summary Este componente é uma janela flutuante de tamanho fixo.
 * Recebe o estado de visibilidade e a função para fechar como props.
 */
import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../hooks/useChat';
import {
   ChatWindow,
   ChatHeader,
   MessagesContainer,
   Message,
   FormContainer,
   TypingIndicator,
} from './styles';

interface DesktopChatProps {
   isOpen: boolean;
   onClose: () => void;
}

const DesktopChat: React.FC<DesktopChatProps> = ({ isOpen, onClose }) => {
   const { messages, isLoading, sendMessage } = useChat('neo-alfa');
   const [inputValue, setInputValue] = useState('');

   const messagesEndRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      if (isOpen) {
         setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
         }, 100);
      }
   }, [messages, isLoading, isOpen]);

   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      sendMessage(inputValue);
      setInputValue('');
   };

   return (
      <ChatWindow isOpen={isOpen}>
         <ChatHeader>
            <div>
               <h3>Assistente Virtual Neo</h3>
               <p>{isLoading ? 'Digitando...' : 'Online'}</p>
            </div>
            {/* 2. O botão de fechar agora chama a função 'onClose' recebida via prop */}
            <button onClick={onClose} aria-label="Fechar chat">
               <svg
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth="2"
                     d="M6 18L18 6M6 6l12 12"
                  />
               </svg>
            </button>
         </ChatHeader>

         <MessagesContainer>
            {messages.map((msg, index) => (
               <Message key={index} sender={msg.role}>
                  <div>{msg.parts[0].text}</div>
               </Message>
            ))}
            {isLoading && (
               <Message sender="model">
                  <div>
                     <TypingIndicator>
                        <span></span>
                        <span></span>
                        <span></span>
                     </TypingIndicator>
                  </div>
               </Message>
            )}
            <div ref={messagesEndRef} />
         </MessagesContainer>

         <FormContainer>
            <form onSubmit={handleSubmit}>
               <input
                  type="text"
                  placeholder="Digite sua mensagem..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
               />
               <button
                  type="submit"
                  disabled={isLoading}
                  aria-label="Enviar mensagem"
               >
                  <svg
                     style={{ height: '1.5rem', width: '1.5rem' }}
                     fill="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                  </svg>
               </button>
            </form>
         </FormContainer>
      </ChatWindow>
   );
};

export default DesktopChat;
