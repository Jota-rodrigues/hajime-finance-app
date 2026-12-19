import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Hajime · Finanças pessoais', description: 'Seu começo financeiro, com clareza.', manifest: '/manifest.json', appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Hajime' } };
export const viewport = { themeColor: '#07151b' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="pt-BR"><body>{children}</body></html>; }
