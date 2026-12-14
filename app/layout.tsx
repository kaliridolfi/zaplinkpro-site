import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZapLink Pro',
  description: 'CRM com WhatsApp simples para organizar conversas, leads e contatos.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
