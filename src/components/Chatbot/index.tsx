/**
 * @file Renderiza o controlador do Chatbot.
 * @summary Este componente renderiza o botão flutuante e o <iframe> que contém
 * a aplicação de chat, gerenciando o estado de visibilidade.
 */
import React, { useState } from 'react';
import { FaRobot } from 'react-icons/fa6'; // Ícone para abrir
import { IoClose } from 'react-icons/io5'; // Ícone para fechar
import { ChatIframe, ToggleChatButton } from './styles';

const Chatbot: React.FC = () => {
   const [isOpen, setIsOpen] = useState(false);

   const handleToggleChat = () => {
      // Dispara o evento do Google Analytics apenas na primeira vez que o chat é aberto
      if (!isOpen) {
         if (window.gtag) {
            window.gtag('event', 'chat_aberto');
         }
      }
      setIsOpen(!isOpen);
   };

   return (
      <>
         {/* O iframe carrega nossa página de chat autônoma e sua visibilidade é controlada pelo CSS */}
         <ChatIframe
            isOpen={isOpen}
            src="/chatbot.html"
            title="Assistente Virtual Neo"
         />

         {/* O botão agora é um 'toggle' que muda de ícone */}
         <ToggleChatButton
            onClick={handleToggleChat}
            aria-label={isOpen ? 'Fechar chat' : 'Abrir chat'}
         >
            {isOpen ? <IoClose size={40} /> : <FaRobot size={32} />}
         </ToggleChatButton>
      </>
   );
};

export default Chatbot;
