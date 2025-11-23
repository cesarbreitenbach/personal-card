import styled from 'styled-components';

export const HeroContainer = styled.section`
  background-color: white;
  padding: 5rem 0; // py-20

  @media (min-width: 768px) {
    padding: 8rem 0; // md:py-32
  }
`;

export const ContentWrapper = styled.div`
  max-width: 1280px; // container
  margin: 0 auto; // mx-auto
  padding: 0 1.5rem; // px-6
  text-align: center;
`;

export const MainHeading = styled.h1`
  font-size: 2.25rem; /* text-4xl */
  font-weight: 700; /* font-bold */
  color: #1f2937; /* text-gray-800 */
  line-height: 1.2; /* leading-tight */
  
  @media (min-width: 768px) {
    font-size: 3.75rem; /* md:text-6xl */
  }

  span {
    color: #3b82f6; /* text-blue-600 */
  }
`;

export const SubHeading = styled.p`
  margin-top: 1rem; /* mt-4 */
  font-size: 1.125rem; /* text-lg */
  color: #4b5563; /* text-gray-600 */
  max-width: 56rem; /* max-w-3xl */
  margin-left: auto;
  margin-right: auto;
`;
