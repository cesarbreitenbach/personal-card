import { useMemo } from 'react';
import styled from 'styled-components';
import ContactCard from './components/ContactCard';
import { useContactProfile } from './hooks/useContactProfile';
import { GlobalStyles } from './styles/GlobalStyes';

/**
 * Extrai o email a partir da URL, aceitando tanto query string quanto caminho no formato /user=email@dominio.
 * @returns Email resolvido ou o padrão quando não informado.
 */
const resolveEmailFromLocation = (): string => {
   const searchParams = new URLSearchParams(window.location.search);
   const emailFromQuery = searchParams.get('user') ?? searchParams.get('email');

   const pathSegment = window.location.pathname
      .split('/')
      .filter(Boolean)
      .pop();

   const emailFromPath = pathSegment
      ? decodeURIComponent(pathSegment.split('=')[1] ?? pathSegment)
      : undefined;

   return (emailFromQuery ?? emailFromPath ?? 'cesar@bybot.net').trim();
};

/**
 * Página principal responsável por renderizar o cartão de visita digital.
 * @returns Estrutura do cartão de visita.
 */
const App: React.FC = () => {
   const email = useMemo(() => resolveEmailFromLocation(), []);
   const { profile, isLoading, error } = useContactProfile(email);

   return (
      <>
         <GlobalStyles />
         <PageWrapper>
            <ContentArea>
               <Intro>
                  <h1>Seu cartão digital personalizado</h1>
                  <p>
                     Compartilhe contato, redes sociais e serviços em um layout pensado para
                     profissionais e empresas que valorizam presença digital.
                  </p>
               </Intro>
               {isLoading && <Feedback>Carregando cartão...</Feedback>}
               {error && <Feedback>{error}</Feedback>}
               {!isLoading && profile && <ContactCard profile={profile} />}
            </ContentArea>
         </PageWrapper>
      </>
   );
};

export default App;

const PageWrapper = styled.div`
   min-height: 100vh;
   background: radial-gradient(circle at 10% 20%, #fef3c7 0, transparent 25%),
      radial-gradient(circle at 90% 10%, #e0f2fe 0, transparent 20%),
      radial-gradient(circle at 15% 80%, #ede9fe 0, transparent 25%),
      #f8fafc;
   display: flex;
   justify-content: center;
   align-items: center;
   padding: 32px 16px;
`;

const ContentArea = styled.div`
   width: 100%;
   max-width: 1200px;
   display: grid;
   grid-template-columns: 1fr;
   gap: 24px;
`;

const Intro = styled.section`
   background: #fff;
   border-radius: 20px;
   padding: 20px 24px;
   box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
   border: 1px solid rgba(0, 0, 0, 0.03);

   h1 {
      font-size: 1.6rem;
      color: #0f172a;
      margin-bottom: 8px;
   }

   p {
      color: #475569;
      font-size: 1rem;
      line-height: 1.5;
   }
`;

const Feedback = styled.p`
   text-align: center;
   color: #475569;
   font-size: 1rem;
`;
