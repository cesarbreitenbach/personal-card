import React from 'react';
import {
   ContactSectionContainer,
   CenteredContainer,
   SectionTitle,
   SectionParagraph,
   ContactButton,
} from './styles';
// so para fazer um push
const ContactSection: React.FC = () => {
   const handleContactClick = () => {
      if (window.gtag) {
         window.gtag('event', 'clique_whatsapp', { tipo_contato: 'rodape' });
      } else {
         console.log(
            'gtag não encontrado. O evento não foi enviado para o Google Analytics.',
         );
      }
   };

   return (
      <ContactSectionContainer id="contato" data-aos="fade-up">
         <CenteredContainer>
            <SectionTitle>Vamos construir algo incrível juntos?</SectionTitle>
            <SectionParagraph>
               Tem um projeto em mente ou precisa de uma solução tecnológica
               para sua empresa? Estamos prontos para transformar seu desafio em
               uma oportunidade.
            </SectionParagraph>

            <ContactButton
               href="https://wa.me/5545999254574"
               target="_blank"
               rel="noopener noreferrer"
               onClick={handleContactClick}
            >
               Fale Conosco pelo WhatsApp
            </ContactButton>
         </CenteredContainer>
      </ContactSectionContainer>
   );
};

export default ContactSection;
