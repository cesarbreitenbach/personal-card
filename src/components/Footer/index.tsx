// src/components/Footer/index.tsx

import React from 'react';
import { FooterContainer, CenteredContainer, CompanyInfo } from './styles';

const appVersion = import.meta.env.VITE_APP_VERSION;

const Footer: React.FC = () => {
   const currentYear = new Date().getFullYear();
   const razaoSocial = 'C&B SERVICOS EM TECNOLOGIA E ENGENHARIA DE SOFTWARE';
   const cnpj = '45.033.110/0001-98';
   const endereco = 'Rua Belém, 1306 - Centro, Cascavel - PR, 85811-020';

   return (
      <FooterContainer>
         <CenteredContainer>
            <p>
               &copy; {currentYear}{' '}
               <span
                  title={`Versão do Kit: ${appVersion}`}
                  style={{ cursor: 'help' }}
               >
                  C&B Engenharia de Software
               </span>
               . Todos os direitos reservados.
            </p>

            <CompanyInfo>
               <p>
                  {razaoSocial} | CNPJ: {cnpj}
               </p>
               <p>{endereco}</p>
            </CompanyInfo>
         </CenteredContainer>
      </FooterContainer>
   );
};

export default Footer;
