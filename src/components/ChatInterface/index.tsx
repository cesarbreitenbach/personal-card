/**
 * @file Renderiza a interface de usuário completa do Chatbot.
 * @summary Este componente vive dentro de um iframe, é autocontido e
 * utiliza o padrão de input não controlado para máxima compatibilidade mobile.
 * @author C&B Engenharia de Software
 */
import React, { useEffect, useRef } from 'react';
import { useChat } from '../../hooks/useChat';
import {
   ChatContainer,
   ChatHeader,
   MessagesContainer,
   Message,
   FormContainer,
   TypingIndicator,
} from './styles';

const ChatInterface: React.FC = () => {
   // O hook useChat gerencia toda a lógica de estado e API - AQUI DEFINIMOS O NOME DO BOT
   // MUDAR ISSO AQUI PRA SER DINAMICO, A GENTE ESCOLHE QUAL BOT VAI SER.
   const { messages, isLoading, sendMessage } = useChat('neo-alfa');

   const messagesEndRef = useRef<HTMLDivElement>(null);
   const inputRef = useRef<HTMLInputElement>(null);

   // Efeito para rolar para a última mensagem
   useEffect(() => {
      setTimeout(() => {
         messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
   }, [messages, isLoading]);

   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const userMessageText = inputRef.current?.value.trim();

      if (!userMessageText) return;

      sendMessage(userMessageText);

      // Limpa o input manualmente após o envio
      if (inputRef.current) {
         inputRef.current.value = '';
      }
   };

   return (
      <ChatContainer>
         <ChatHeader>
            <div>
               <h3>Assistente Virtual Neo</h3>
               <p>{isLoading ? 'Digitando...' : 'Online'}</p>
            </div>
            {/* O botão de fechar no futuro será controlado pelo componente pai */}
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
               {/* Este é um input "não controlado" para evitar re-renderizações e bugs no iOS */}
               <input
                  ref={inputRef}
                  type="text"
                  placeholder="Digite sua mensagem..."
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
      </ChatContainer>
   );
};

export default ChatInterface;
