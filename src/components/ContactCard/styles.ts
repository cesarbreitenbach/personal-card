import styled from 'styled-components';

export const CardLayout = styled.article`
   max-width: 440px;
   margin: 32px auto;
   background: #ffffff;
   border-radius: 24px;
   overflow: hidden;
   box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
   border: 1px solid rgba(0, 0, 0, 0.04);
`;

export const CardHeader = styled.header<{ backgroundColor: string; textColor: string }>`
   display: flex;
   justify-content: space-between;
   align-items: center;
   padding: 20px 24px;
   background: ${({ backgroundColor }) => backgroundColor};
   color: ${({ textColor }) => textColor};
`;

export const LogoWrapper = styled.div`
   display: flex;
   align-items: center;
   gap: 12px;
`;

export const Logo = styled.img`
   width: 56px;
   height: 56px;
   border-radius: 50%;
   object-fit: cover;
   background: #fff;
   border: 2px solid rgba(255, 255, 255, 0.4);
`;

export const Subtitle = styled.span`
   font-size: 0.9rem;
   opacity: 0.9;
`;

export const Badge = styled.span<{ color: string }>`
   display: inline-flex;
   align-items: center;
   justify-content: center;
   padding: 8px 12px;
   border-radius: 999px;
   background: ${({ color }) => color};
   color: #fff;
   font-weight: 600;
   font-size: 0.85rem;
`;

export const CardBody = styled.div`
   padding: 24px 24px 32px;
   display: flex;
   flex-direction: column;
   align-items: center;
   text-align: center;
   gap: 12px;
`;

export const ProfileImage = styled.img`
   width: 144px;
   height: 144px;
   object-fit: cover;
   border-radius: 16px;
   border: 4px solid #ffffff;
   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
   margin-top: -72px;
`;

export const Name = styled.h1`
   font-size: 1.4rem;
   font-weight: 700;
   color: #1f2937;
`;

export const Profession = styled.h2`
   font-size: 1rem;
   font-weight: 600;
   color: #6b7280;
`;

export const Tagline = styled.p`
   font-size: 0.98rem;
   color: #4b5563;
   margin-top: 4px;
`;

export const Description = styled.p`
   font-size: 0.95rem;
   color: #4b5563;
   line-height: 1.5;
`;

export const ContactSection = styled.section`
   width: 100%;
   margin-top: 16px;
`;

export const SectionHeading = styled.h3`
   font-size: 0.95rem;
   font-weight: 700;
   color: #1f2937;
   margin-bottom: 8px;
   text-align: left;
`;

export const ActionGrid = styled.div`
   display: grid;
   grid-template-columns: repeat(auto-fit, minmax(56px, 1fr));
   gap: 12px;
`;

export const IconButton = styled.a<{ $accentColor: string }>`
   display: inline-flex;
   align-items: center;
   justify-content: center;
   height: 56px;
   width: 100%;
   border-radius: 14px;
   border: 1px solid rgba(0, 0, 0, 0.05);
   background: #f9fafb;
   color: #1f2937;
   font-size: 1.1rem;
   transition: all 0.2s ease;

   &:hover {
      color: #fff;
      background: ${({ $accentColor }) => $accentColor};
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
      transform: translateY(-2px);
   }
`;

export const ServicesList = styled.div`
   display: grid;
   grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
   gap: 12px;
`;

export const ServiceItemCard = styled.div`
   padding: 12px;
   border: 1px solid rgba(0, 0, 0, 0.05);
   border-radius: 12px;
   background: #f8fafc;
   text-align: left;

   h4 {
      margin: 0 0 6px;
      font-size: 0.98rem;
      color: #111827;
   }

   p {
      margin: 0;
      color: #4b5563;
      font-size: 0.92rem;
      line-height: 1.4;
   }
`;

export const ActionButton = styled.a<{ $bgColor: string }>`
   width: 100%;
   margin-top: 18px;
   background: ${({ $bgColor }) => $bgColor};
   color: #fff;
   padding: 14px 16px;
   border-radius: 12px;
   text-decoration: none;
   font-weight: 700;
   font-size: 1rem;
   box-shadow: 0 16px 40px rgba(0, 0, 0, 0.12);
   transition: transform 0.2s ease, box-shadow 0.2s ease;

   &:hover {
      transform: translateY(-1px);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.14);
   }
`;
