import { styled } from "styled-components";
import { Container } from "../common/Container";

export const AboutSectionContainer = styled.section`
  padding: 4rem 0; // py-16
  background-color: #f9fafb; // bg-gray-100
`;

// Estilizando nosso Container para ser centralizado para esta seção específica
export const CenteredContainer = styled(Container)`
  text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 1.875rem; // text-3xl
  font-weight: 700; // font-bold
  margin-bottom: 2rem; // mb-8
`;

export const SectionText = styled.p`
  max-width: 64rem; // max-w-4xl
  margin: 0 auto;
  color: #374151; // text-gray-700
  line-height: 1.75;
`;