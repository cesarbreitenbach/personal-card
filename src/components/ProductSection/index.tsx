import React from 'react';
import ProductCard from '../ProductCard';
import {
   ProductsSectionContainer,
   CenteredContainer,
   SectionTitle,
   CardsWrapper,
} from './styles';

// No futuro, se tiver mais produtos, basta adicionar a este array
const productsData = [
   {
      imageUrl: '/capa.png', // Lembre-se de colocar a capa.png na pasta 'public'
      title: 'Mentalidade Milionária na Era Digital',
      description:
         'Um guia prático que aplica a lógica da engenharia para reprogramar sua mente para o sucesso e a produtividade no mundo moderno.',
      ctaText: 'Quero Saber Mais',
      ctaLink: 'https://mentalidade-milionaria.cbengsoftware.com.br',
   },
];

const ProductsSection: React.FC = () => {
   return (
      <ProductsSectionContainer id="produtos">
         <CenteredContainer>
            <SectionTitle>Nossos Produtos</SectionTitle>
            <CardsWrapper>
               {productsData.map((product) => (
                  <div
                     key={product.title}
                     data-aos="fade-up"
                     data-aos-delay="100"
                  >
                     <ProductCard
                        key={product.title}
                        imageUrl={product.imageUrl}
                        title={product.title}
                        description={product.description}
                        ctaText={product.ctaText}
                        ctaLink={product.ctaLink}
                     />
                  </div>
               ))}
            </CardsWrapper>
         </CenteredContainer>
      </ProductsSectionContainer>
   );
};

export default ProductsSection;
