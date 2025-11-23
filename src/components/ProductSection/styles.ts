import styled from 'styled-components';
import { Container } from '../common/Container';

export const ProductsSectionContainer = styled.section`
  padding: 4rem 0; /* py-16 */
  background-color: #f9fafb; /* bg-gray-100 */
`;

export const CenteredContainer = styled(Container)`
    text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 1.875rem; /* text-3xl */
  font-weight: 700; /* font-bold */
  margin-bottom: 3rem; /* mb-12 */
`;

export const CardsWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem; /* gap-8 */
`;