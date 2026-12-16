import type { Metadata } from 'next';
import './globals.css';

const description =
  'Em breve: o ZapLink Pro organiza conversas, leads e contatos do WhatsApp em uma tela só, feito para a pequena empresa. Entre na lista de espera e seja avisado da abertura do beta.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zaplinkpro.com.br'),
  title: 'ZapLink Pro — Em breve | CRM com WhatsApp em uma tela só',
  description,
  openGraph: {
    title: 'ZapLink Pro — Em breve',
    description,
    url: 'https://www.zaplinkpro.com.br',
    siteName: 'ZapLink Pro',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'ZapLink Pro — Em breve',
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
