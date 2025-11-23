export interface SocialLinks {
   linkedin?: string;
   facebook?: string;
   instagram?: string;
   whatsapp?: string;
   phone?: string;
   website?: string;
   email?: string;
}

export interface ServiceItem {
   id: string;
   label: string;
   description?: string;
}

export interface BrandPalette {
   primaryColor: string;
   secondaryColor: string;
   accentColor: string;
   logoUrl: string;
}

export interface ContactProfile {
   email: string;
   name: string;
   profession: string;
   headline?: string;
   avatarUrl: string;
   brand: BrandPalette;
   social: SocialLinks;
   services: ServiceItem[];
   businessHours?: string;
   summary?: string;
   actionLabel?: string;
}
