import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clash Royale Deck Optimizer',
  description:
    'Generate optimized war decks and upgrades from your player profile.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
