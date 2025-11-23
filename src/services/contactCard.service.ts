import { ContactProfile } from '../types/contactCard';

const mockProfiles: Record<string, ContactProfile> = {
   'cesar@bybot.net': {
      email: 'cesar@bybot.net',
      name: 'César Augusto Breitenbach',
      profession: 'Engenheiro de Software',
      headline: 'Transformando negócios com soluções digitais sob medida.',
      avatarUrl:
         'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=640&q=80',
      brand: {
         primaryColor: '#6a453d',
         secondaryColor: '#f7e6d0',
         accentColor: '#b2763e',
         logoUrl: 'https://via.placeholder.com/80x80.png?text=BYBOT',
      },
      social: {
         linkedin: 'https://www.linkedin.com/in/cesar-breitenbach/',
         facebook: 'https://www.facebook.com/profile.php?id=61583382373662',
         instagram: 'https://www.instagram.com/theorcrim/',
         whatsapp: 'https://wa.me/5551999999999?text=Olá,%20gostaria%20de%20falar%20sobre%20seus%20serviços.',
         phone: 'tel:+5551999999999',
         website: 'https://bybot.net',
         email: 'mailto:cesar@bybot.net',
      },
      services: [
         {
            id: 'mobile-dev',
            label: 'Desenvolvimento Mobile',
            description: 'Aplicativos nativos e híbridos focados em performance e UX.',
         },
         {
            id: 'web-dev',
            label: 'Desenvolvimento Web',
            description: 'Portais e sistemas escaláveis, alinhados à estratégia do negócio.',
         },
         {
            id: 'whatsapp-bots',
            label: 'Bots para WhatsApp',
            description: 'Automação de atendimento e integrações inteligentes com chatbots.',
         },
      ],
      businessHours: 'Atendimento de segunda a sexta, das 9h às 18h',
      summary:
         'Especialista em engenharia de software com foco em escalabilidade, manutenibilidade e entrega contínua de valor.',
      actionLabel: 'Agende uma conversa',
   },
};

/**
 * Simula a busca de um cartão de visita personalizado a partir do email informado.
 * @param email Email do profissional.
 * @returns Perfil completo para renderização do cartão de visita.
 */
export const getContactProfile = async (email: string): Promise<ContactProfile> => {
   const normalizedEmail = email.toLowerCase();

   if (mockProfiles[normalizedEmail]) {
      return Promise.resolve(mockProfiles[normalizedEmail]);
   }

   const fallbackProfile: ContactProfile = {
      email,
      name: 'Profissional em Destaque',
      profession: 'Consultor(a)',
      headline: 'Cartão de visita digital para apresentar o melhor do seu trabalho.',
      avatarUrl:
         'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=640&q=80',
      brand: {
         primaryColor: '#2d3047',
         secondaryColor: '#f3f4f6',
         accentColor: '#e07a5f',
         logoUrl: 'https://via.placeholder.com/80x80.png?text=LOGO',
      },
      social: {
         whatsapp: 'https://wa.me/5551999999999?text=Olá,%20quero%20saber%20mais!',
         phone: 'tel:+5551999999999',
         email: `mailto:${email}`,
      },
      services: [
         {
            id: 'service-1',
            label: 'Serviço Personalizado',
            description: 'Detalhe aqui os diferenciais e benefícios do seu atendimento.',
         },
      ],
      businessHours: 'Horário flexível conforme a disponibilidade do cliente.',
      summary:
         'Use este cartão para compartilhar contatos, redes e serviços com a sua audiência.',
      actionLabel: 'Fale comigo agora',
   };

   return Promise.resolve(fallbackProfile);
};
