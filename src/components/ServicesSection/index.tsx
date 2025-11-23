import React from 'react';
import ServiceCard from '../ServiceCard'; // Importando o nosso componente-filho
import {
   ServicesSectionContainer,
   CenteredContainer,
   SectionTitle,
   ServicesGrid,
} from './styles';

// Os dados dos nossos serviços. No futuro, isso pode vir da sua API.
const servicesData = [
   {
      icon: '📱',
      title: 'Aplicativos Mobile',
      description:
         'Desenvolvemos aplicativos nativos e híbridos para Android e iOS, com foco em performance, design intuitivo e uma experiência de usuário memorável.',
   },
   {
      icon: '🌐',
      title: 'Criação de Sites',
      description:
         'Construímos sites institucionais e plataformas web customizadas, responsivas e otimizadas para motores de busca (SEO) que convertem visitantes em clientes.',
   },
   {
      icon: '🤖',
      title: 'Inteligência Artificial',
      description:
         'Implementamos soluções de IA para automatizar tarefas, analisar dados e gerar insights, integrando o poder do futuro aos negócios de hoje.',
   },
];

const ServicesSection: React.FC = () => {
   return (
      <ServicesSectionContainer id="servicos" data-aos="fade-up">
         <CenteredContainer>
            <SectionTitle>Nossos Serviços</SectionTitle>
            <ServicesGrid>
               {servicesData.map((service, index) => (
                  <div
                     key={service.title}
                     data-aos="fade-up"
                     data-aos-delay={100 * (index + 1)}
                  >
                     <ServiceCard
                        icon={service.icon}
                        title={service.title}
                        description={service.description}
                     />
                  </div>
               ))}
            </ServicesGrid>
         </CenteredContainer>
      </ServicesSectionContainer>
   );
};

export default ServicesSection;
