import styled from 'styled-components';

export const CardWrapper = styled.div`
  background-color: white;
  border-radius: 0.5rem; /* rounded-lg */
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1); /* shadow-lg */
  overflow: hidden; /* Garante que a imagem não "vaze" das bordas arredondadas */
  width: 100%;
  max-width: 24rem; /* max-w-sm */
  display: flex;
  flex-direction: column;
`;

export const ImageContainer = styled.div`
  height: 16rem; /* h-64 */
  background-color: #e5e7eb; /* bg-gray-200 */
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CardImage = styled.img`
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
`;

export const ContentWrapper = styled.div`
  padding: 1.5rem; /* p-6 */
  display: flex;
  flex-direction: column;
  flex-grow: 1; /* Faz este container ocupar o espaço restante */
`;

export const CardTitle = styled.h3`
  font-size: 1.25rem; /* text-xl */
  font-weight: 700; /* font-bold */
  margin-bottom: 0.5rem; /* mb-2 */
`;

export const CardDescription = styled.p`
  color: #4b5563; /* text-gray-600 */
  margin-bottom: 1rem; /* mb-4 */
  flex-grow: 1; /* Faz a descrição ocupar o espaço, empurrando o botão para baixo */
`;

export const CtaButton = styled.a`
  margin-top: 1rem; /* mt-4 */
  background-color: #22c55e; /* bg-green-500 */
  color: white;
  text-align: center;
  padding: 0.5rem 1rem; /* py-2 px-4 */
  border-radius: 9999px; /* rounded-full */
  transition: background-color 0.3s;
  text-decoration: none;

  &:hover {
    background-color: #16a34a; /* hover:bg-green-600 */
  }
`;