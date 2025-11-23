import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
   getChatHistory,
   sendMessageToCore,
   type UniversalMessage,
} from '../services/chat.service';
import type { ChatMessage } from '../services/chat.service'; // Importamos o tipo centralizado

/**
 * Hook customizado, corrigido e unificado para o webchat.
 * @param clientId - O ID do bot cliente a ser utilizado na conversa.
 */
export const useChat = (clientId: string) => {
   const [messages, setMessages] = useState<ChatMessage[]>([]);
   const [isLoading, setIsLoading] = useState(true); // Começa carregando, pois vamos buscar o histórico
   const [sessionId, setSessionId] = useState<string | null>(null);

   /**
    * Efeito de inicialização ÚNICO. Roda uma vez quando o hook é montado.
    * Responsável por obter/criar um ID de sessão e carregar o histórico.
    */
   useEffect(() => {
      const initializeChat = async () => {
         setIsLoading(true);
         try {
            let currentSessionId = localStorage.getItem('neo_session_id');

            if (currentSessionId) {
               // Se já temos uma sessão, buscamos o histórico dela.
               console.log('Sessão de webchat recuperada:', currentSessionId);
               const history = await getChatHistory(currentSessionId);

               if (history && history.length > 0) {
                  setMessages(history);
               } else {
                  // Se não houver histórico no backend, mostra a mensagem de boas-vindas.
                  setMessages([
                     {
                        role: 'model',
                        parts: [
                           {
                              text: 'Olá! Sou o Neo. Como posso te ajudar hoje?',
                           },
                        ],
                     },
                  ]);
               }
            } else {
               // Se não houver sessão, cria uma nova e mostra a mensagem de boas-vindas.
               currentSessionId = uuidv4();
               localStorage.setItem('neo_session_id', currentSessionId);
               console.log(
                  'Nova sessão de webchat iniciada:',
                  currentSessionId,
               );
               setMessages([
                  {
                     role: 'model',
                     parts: [
                        {
                           text: 'Olá! Sou o Neo, assistente virtual da C&B. Como posso ajudar?',
                        },
                     ],
                  },
               ]);
            }

            setSessionId(currentSessionId);
         } catch (error) {
            console.error('Falha ao inicializar o chat:', error);
            setMessages([
               {
                  role: 'model',
                  parts: [
                     {
                        text: 'Desculpe, estou com problemas para me conectar agora. Tente recarregar a página.',
                     },
                  ],
               },
            ]);
         } finally {
            setIsLoading(false);
         }
      };

      initializeChat();
   }, [clientId]); // Roda novamente se o clientId mudar.

   /**
    * Função para enviar uma nova mensagem do usuário.
    * (Esta função já estava correta e não precisou de alterações)
    */
   const sendMessage = async (userMessageText: string) => {
      if (!userMessageText.trim() || isLoading || !sessionId) return;

      const userMessage: ChatMessage = {
         role: 'user',
         parts: [{ text: userMessageText }],
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
         const messageToSend: UniversalMessage = {
            channel: 'webchat',
            clientId: clientId,
            sessionId: sessionId,
            text: userMessageText,
         };

         const data = await sendMessageToCore(messageToSend);
         const modelResponse = data.reply;

         setMessages((prev) => [
            ...prev,
            { role: 'model', parts: [{ text: modelResponse }] },
         ]);
      } catch (error) {
         console.error('Falha no envio da mensagem:', error);
         setMessages((prev) => [
            ...prev,
            {
               role: 'model',
               parts: [{ text: 'Desculpe, ocorreu um erro de conexão.' }],
            },
         ]);
      } finally {
         setIsLoading(false);
      }
   };

   return {
      messages,
      isLoading,
      sendMessage,
   };
};
