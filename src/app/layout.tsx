import { OrdensProvider } from '@/context/OrdemContext';

export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        <OrdensProvider>{children}</OrdensProvider>
      </body>
    </html>
  );
}