import {
   FaFacebookF,
   FaGlobe,
   FaInstagram,
   FaLinkedinIn,
   FaPhoneAlt,
   FaWhatsapp,
   FaEnvelope,
} from 'react-icons/fa';
import { ContactProfile, ServiceItem } from '../../types/contactCard';
import {
   ActionButton,
   ActionGrid,
   Badge,
   CardBody,
   CardHeader,
   CardLayout,
   ContactSection,
   Description,
   IconButton,
   Logo,
   LogoWrapper,
   Name,
   ProfileImage,
   Profession,
   SectionHeading,
   ServiceItemCard,
   ServicesList,
   Subtitle,
   Tagline,
} from './styles';

interface ContactCardProps {
   profile: ContactProfile;
}

/**
 * Verifica se existe ao menos um link social disponível.
 * @param services Lista de URLs opcionais.
 * @returns Indicador booleano.
 */
const hasAnySocial = (services: Array<string | undefined>): services is string[] =>
   services.some((service) => Boolean(service));

/**
 * Componente responsável por exibir o cartão de visita dinâmico.
 * @param props Propriedades contendo o perfil a ser exibido.
 * @returns Estrutura visual do cartão.
 */
const ContactCard: React.FC<ContactCardProps> = ({ profile }) => {
   const {
      name,
      profession,
      avatarUrl,
      headline,
      brand,
      social,
      services,
      businessHours,
      summary,
      actionLabel,
      email,
   } = profile;

   const socialLinks: Array<{ label: string; href?: string; icon: JSX.Element }> = [
      { label: 'WhatsApp', href: social.whatsapp, icon: <FaWhatsapp /> },
      { label: 'Telefone', href: social.phone, icon: <FaPhoneAlt /> },
      { label: 'LinkedIn', href: social.linkedin, icon: <FaLinkedinIn /> },
      { label: 'Instagram', href: social.instagram, icon: <FaInstagram /> },
      { label: 'Facebook', href: social.facebook, icon: <FaFacebookF /> },
      { label: 'Site', href: social.website, icon: <FaGlobe /> },
      { label: 'Email', href: social.email, icon: <FaEnvelope /> },
   ];

   const filteredSocialLinks = socialLinks.filter(({ href }) => Boolean(href));

   return (
      <CardLayout>
         <CardHeader backgroundColor={brand.primaryColor} textColor={brand.secondaryColor}>
            <LogoWrapper>
               <Logo src={brand.logoUrl} alt="Logo do profissional" />
               <Subtitle>{email}</Subtitle>
            </LogoWrapper>
            <Badge color={brand.accentColor}>Cartão Digital</Badge>
         </CardHeader>
         <CardBody>
            <ProfileImage src={avatarUrl} alt={`Foto de ${name}`} />
            <Name>{name}</Name>
            <Profession>{profession}</Profession>
            {headline && <Tagline>{headline}</Tagline>}

            {summary && <Description>{summary}</Description>}

            {hasAnySocial(filteredSocialLinks.map(({ href }) => href)) && (
               <ContactSection>
                  <SectionHeading>Contatos e redes</SectionHeading>
                  <ActionGrid>
                     {filteredSocialLinks.map(({ href, icon, label }) => (
                        <IconButton
                           key={label}
                           href={href}
                           target="_blank"
                           rel="noreferrer"
                           aria-label={label}
                           $accentColor={brand.accentColor}
                        >
                           {icon}
                        </IconButton>
                     ))}
                  </ActionGrid>
               </ContactSection>
            )}

            <ContactSection>
               <SectionHeading>Serviços</SectionHeading>
               <ServicesList>
                  {services.map((service: ServiceItem) => (
                     <ServiceItemCard key={service.id}>
                        <h4>{service.label}</h4>
                        {service.description && <p>{service.description}</p>}
                     </ServiceItemCard>
                  ))}
               </ServicesList>
            </ContactSection>

            {businessHours && (
               <ContactSection>
                  <SectionHeading>Agenda</SectionHeading>
                  <Description>{businessHours}</Description>
               </ContactSection>
            )}

            {actionLabel && social.whatsapp && (
               <ActionButton href={social.whatsapp} target="_blank" $bgColor={brand.primaryColor}>
                  {actionLabel}
               </ActionButton>
            )}
         </CardBody>
      </CardLayout>
   );
};

export default ContactCard;
