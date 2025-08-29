import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Mon SaaS Notaire',
  description: 'MVP de gestion de dossiers immobiliers'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
