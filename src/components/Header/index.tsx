import { useState } from 'react';
import {
   DesktopNavLinks,
   HeaderContainer,
   LogoContainer,
   MobileMenu,
   MobileMenuButton,
   Nav,
} from './styles';

const Header: React.FC = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   return (
      <HeaderContainer>
         <Nav>
            <LogoContainer>
               <img src="/logo.png" alt="Logo da C&B Engenharia de Software" />
               <div className="text-xl font-bold">
                  <span style={{ color: '#d1d5db' }}>
                     C&B{' '}
                     <span style={{ color: '#60a5fa' }}>
                        Engenharia de Software
                     </span>
                  </span>
               </div>
            </LogoContainer>

            <DesktopNavLinks>
               <a href="#sobre">Sobre</a>
               <a href="#servicos">Serviços</a>
               <a href="#produtos">Produtos</a>
               <a
                  href="#contato"
                  style={{
                     backgroundColor: '#3b82f6',
                     color: 'white',
                     padding: '0.5rem 1rem',
                     borderRadius: '9999px',
                  }}
               >
                  Contato
               </a>
            </DesktopNavLinks>

            <MobileMenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
               <svg
                  className="w-6 h-6"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
               >
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth="2"
                     d="M4 6h16M4 12h16m-7 6h7"
                  ></path>
               </svg>
            </MobileMenuButton>
         </Nav>

         <MobileMenu isOpen={isMenuOpen}>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)}>
               Sobre
            </a>
            <a href="#servicos" onClick={() => setIsMenuOpen(false)}>
               Serviços
            </a>
            <a href="#produtos" onClick={() => setIsMenuOpen(false)}>
               Produtos
            </a>
            <a href="#contato" onClick={() => setIsMenuOpen(false)}>
               Contato
            </a>
         </MobileMenu>
      </HeaderContainer>
   );
};

export default Header;
