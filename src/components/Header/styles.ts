import styled from 'styled-components';

export const HeaderContainer = styled.header`
  background-color: #003366;
  color: white;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); /* shadow-md */
  position: sticky;
  top: 0;
  z-index: 50;
`;

// O <nav> que centraliza o conteúdo
export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1280px; /* container */
  margin: 0 auto;
  padding: 0.75rem 1.5rem; /* px-6 py-3 */
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 1.25rem; /* text-xl */

  img {
    height: 7rem; /* h-28 */
    width: 7rem; /* w-28 */
    border-radius: 9999px; /* rounded-full */
    object-fit: cover;
    border: 2px solid #3b82f6; /* border-blue-600 */
    margin-right: 1rem; /* mr-4 */
  }
`;

export const DesktopNavLinks = styled.div`
  display: none; // Escondido em telas pequenas
  align-items: center;
  gap: 1.5rem; /* space-x-6 */

  @media (min-width: 768px) { // Mostrado a partir de 'md'
    display: flex;
  }

  a {
    color: white;
    text-decoration: none;
    transition: color 0.3s;
    &:hover {
      color: #93c5fd; /* hover:text-blue-300 */
    }
  }
`;

export const MobileMenuButton = styled.button`
  display: block;
  background: none;
  border: none;
  color: white;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
  
  &:hover {
    color: #93c5fd; /* hover:text-blue-300 */
  }
`;

export const MobileMenu = styled.div<{ isOpen: boolean }>`
  display: ${props => props.isOpen ? 'block' : 'none'};
  background-color: white;
  border-top: 1px solid #e5e7eb;
  color: #4b5563; /* text-gray-600 */

  @media (min-width: 768px) {
    display: none;
  }

  a {
    display: block;
    padding: 0.5rem 1rem; /* py-2 px-4 */
    font-size: 0.875rem; /* text-sm */
    text-decoration: none;
    color: inherit;
    &:hover {
      background-color: #f3f4f6; /* hover:bg-gray-100 */
    }
  }
`;
