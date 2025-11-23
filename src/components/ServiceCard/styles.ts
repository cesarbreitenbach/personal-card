import styled from 'styled-components';

export const CardWrapper = styled.div`
  background-color: white;
  padding: 2rem; /* p-8 */
  border-radius: 0.5rem; /* rounded-lg */
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); /* shadow-lg */
  text-align: center;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-0.5rem); /* hover:-translate-y-2 */
  }
`;

export const IconWrapper = styled.div`
  font-size: 3rem; /* text-5xl */
  color: #3b82f6; /* text-blue-600 */
  margin-bottom: 1rem; /* mb-4 */
`;

export const CardTitle = styled.h3`
  font-size: 1.25rem; /* text-xl */
  font-weight: 700; /* font-bold */
  margin-bottom: 0.5rem; /* mb-2 */
`;

export const CardDescription = styled.p`
  color: #4b5563; /* text-gray-600 */
`;