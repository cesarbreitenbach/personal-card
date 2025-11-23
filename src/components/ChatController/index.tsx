/**
 * @file Componente controlador que decide qual chat renderizar (Desktop ou Mobile).
 */
import React, { useState } from 'react';
import { FaRobot } from 'react-icons/fa6';
import { useIsMobile } from '../../hooks/useIsMobile';
import DesktopChat from '../DesktopChat';
import MobileChatModal from '../MobileChatModal';
import { OpenChatButton } from '../DesktopChat/styles';

const ChatController: React.FC = () => {
   const [isOpen, setIsOpen] = useState(false);
   const isMobile = useIsMobile();

   const handleOpen = () => {
      if (!isOpen && window.gtag) {
         window.gtag('event', 'chat_aberto');
      }
      setIsOpen(true);
   };

   const handleClose = () => {
      setIsOpen(false);
   };

   return (
      <>
         {/* 2. O botão de ação agora só precisa de uma função para abrir */}
         {!isOpen && (
            <OpenChatButton onClick={handleOpen}>
               <FaRobot size={32} />
            </OpenChatButton>
         )}

         {/* Renderização condicional passando a função de fechar para ambos os filhos */}
         {isMobile ? (
            <MobileChatModal isOpen={isOpen} onClose={handleClose} />
         ) : (
            <DesktopChat isOpen={isOpen} onClose={handleClose} />
         )}
      </>
   );
};

export default ChatController;
