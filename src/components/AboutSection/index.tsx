import React from 'react';
import {
   AboutSectionContainer,
   CenteredContainer,
   SectionText,
   SectionTitle,
} from './styles';

const AboutSection: React.FC = () => {
   return (
      <AboutSectionContainer id="sobre" data-aos="fade-up">
         <CenteredContainer>
            <SectionTitle>Nossa Missão</SectionTitle>
            <SectionText>
               Na C&B Engenharia de Software, nossa missão é clara: ser a ponte
               entre um desafio de negócio e uma solução tecnológica de alta
               performance. Acreditamos que o software bem projetado não apenas
               resolve problemas, mas cria oportunidades, otimiza processos e
               potencializa o crescimento. Estamos aqui para construir o futuro
               da sua empresa, linha de código por linha de código.
            </SectionText>
         </CenteredContainer>
      </AboutSectionContainer>
   );
};
export default AboutSection;
