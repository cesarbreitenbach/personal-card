import styled from 'styled-components';
import { Container } from '../common/Container';

export const ContactSectionContainer = styled.section`
  padding: 5rem 0; /* py-20 */
  background-color: #3b82f6; /* bg-blue-700 */
  color: white;
`;

export const CenteredContainer = styled(Container)`
  text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 1.875rem; /* text-3xl */
  font-weight: 700; /* font-bold */
  margin-bottom: 1rem; /* mb-4 */
`;

export const SectionParagraph = styled.p`
  color: #dbeafe; /* text-blue-100 */
  max-width: 42rem; /* max-w-2xl */
  margin: 0 auto 2rem; /* mx-auto mb-8 */
`;

export const ContactButton = styled.a`
  display: inline-block;
  background-color: white;
  color: #2563eb; /* text-blue-600 */
  font-weight: 700; /* font-bold */
  padding: 0.75rem 2rem; /* py-3 px-8 */
  border-radius: 9999px; /* rounded-full */
  text-decoration: none;
  transition: all 0.3s;
  transform-origin: center;

  &:hover {
    background-color: #f3f4f6; /* hover:bg-gray-200 */
    transform: scale(1.05); /* hover:scale-105 */
  }
`;