declare global {
   interface Window {
      gtag?: (
         command: 'event',
         action: string,
         params?: { [key: string]: unknown },
      ) => void;
   }
}

export {};
