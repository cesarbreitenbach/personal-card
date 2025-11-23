import styled from 'styled-components';
import { Container } from '../common/Container';

export const ServicesSectionContainer = styled.section`
  padding: 4rem 0; /* py-16 */
`;

export const CenteredContainer = styled(Container)`
    text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 1.875rem; /* text-3xl */
  font-weight: 700; /* font-bold */
  margin-bottom: 3rem; /* mb-12 */
`;

export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr; /* Padrão para mobile */
  gap: 2rem; /* gap-8 */
  text-align: left; /* Alinha o texto dos cards à esquerda */

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr); /* 3 colunas em telas médias e grandes */
  }
`;