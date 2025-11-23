/**
 * @file Renderiza o modal de chat em tela cheia para mobile.
 * @summary Inclui a lógica de fechar ao clicar no overlay ou no botão dedicado.
 */
import React from 'react';
import {
   ModalOverlay,
   ModalContent,
   ChatIframe,
   CloseButtonWrapper,
} from './styles';

interface MobileChatModalProps {
   isOpen: boolean;
   onClose: () => void;
}

const MobileChatModal: React.FC<MobileChatModalProps> = ({
   isOpen,
   onClose,
}) => {
   return (
      <ModalOverlay isOpen={isOpen} onClick={onClose}>
         <ModalContent isOpen={isOpen} onClick={(e) => e.stopPropagation()}>
            <ChatIframe src="/chatbot.html" title="Assistente Virtual Neo" />
            {/* O novo botão de fechar dedicado */}
            <CloseButtonWrapper>
               <button onClick={onClose}>Fechar</button>
            </CloseButtonWrapper>
         </ModalContent>
      </ModalOverlay>
   );
};

export default MobileChatModal;
