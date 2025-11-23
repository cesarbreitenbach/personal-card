import styled from 'styled-components';
import { Container } from '../common/Container';

export const FooterContainer = styled.footer`
  background-color: #1f2937; /* bg-gray-800 */
  color: white;
  padding: 1.5rem 0; /* py-6 */
`;

export const CenteredContainer = styled(Container)`
  text-align: center;
`;

export const CompanyInfo = styled.div`
  margin-top: 1rem; /* Adiciona um espaço acima */
  font-size: 0.75rem; /* Deixa a fonte um pouco menor */
  line-height: 1.5;
  color: #9ca3af; /* Um tom de cinza mais claro (text-gray-400) */

  p {
    margin-bottom: 0.25rem;
  }
`;