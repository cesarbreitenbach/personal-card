import { useEffect, useState } from 'react';
import { ContactProfile } from '../types/contactCard';
import { getContactProfile } from '../services/contactCard.service';

type ContactProfileState = {
   profile?: ContactProfile;
   isLoading: boolean;
   error?: string;
};

/**
 * Hook responsável por carregar o cartão de visita a partir do email da URL.
 * @param email Email do profissional.
 * @returns Estado com perfil, loading e mensagem de erro (quando houver).
 */
export const useContactProfile = (email: string): ContactProfileState => {
   const [state, setState] = useState<ContactProfileState>({
      isLoading: true,
   });

   useEffect(() => {
      const loadProfile = async () => {
         try {
            const profile = await getContactProfile(email);
            setState({ profile, isLoading: false });
         } catch {
            setState({
               isLoading: false,
               error: 'Não foi possível carregar o cartão de visita.',
            });
         }
      };

      void loadProfile();
   }, [email]);

   return state;
};
