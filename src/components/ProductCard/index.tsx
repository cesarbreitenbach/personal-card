import React from 'react';
import {
   CardWrapper,
   ImageContainer,
   CardImage,
   ContentWrapper,
   CardTitle,
   CardDescription,
   CtaButton,
} from './styles';

interface ProductCardProps {
   imageUrl: string;
   title: string;
   description: string;
   ctaText: string;
   ctaLink: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
   imageUrl,
   title,
   description,
   ctaText,
   ctaLink,
}) => {
   return (
      <CardWrapper>
         <ImageContainer>
            <CardImage src={imageUrl} alt={`Capa do produto ${title}`} />
         </ImageContainer>
         <ContentWrapper>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
            <CtaButton href={ctaLink} target="_blank" rel="noopener noreferrer">
               {ctaText}
            </CtaButton>
         </ContentWrapper>
      </CardWrapper>
   );
};

export default ProductCard;
