import {
   ContentWrapper,
   HeroContainer,
   MainHeading,
   SubHeading,
} from './styles';

const HeroSection: React.FC = () => {
   return (
      <HeroContainer id="hero">
         <ContentWrapper>
            <MainHeading>
               Transformamos <span>Ideias</span> em Realidade Digital
            </MainHeading>
            <SubHeading>
               Aplicamos a lógica e a precisão da engenharia para construir
               soluções de software robustas, inteligentes e intuitivas que
               impulsionam o seu negócio.
            </SubHeading>
         </ContentWrapper>
      </HeroContainer>
   );
};

export default HeroSection;
