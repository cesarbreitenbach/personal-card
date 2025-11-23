import React from 'react';
import { CardWrapper, IconWrapper, CardTitle, CardDescription } from './styles';

// Definimos as propriedades que este componente espera receber
interface ServiceCardProps {
   icon: string;
   title: string;
   description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
   icon,
   title,
   description,
}) => {
   return (
      <CardWrapper>
         <IconWrapper>{icon}</IconWrapper>
         <CardTitle>{title}</CardTitle>
         <CardDescription>{description}</CardDescription>
      </CardWrapper>
   );
};

export default ServiceCard;
