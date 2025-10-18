// app/layout.tsx
import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My App',
  description: 'Learning full stack with Next.js',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #eee' }}>
          <nav style={{ display: 'flex', gap: 12 }}>
            <Link href="/">Home</Link>
            <Link href="/todos">Todos</Link>
          </nav>
        </header>
        <main style={{ maxWidth: 720, margin: '24px auto', padding: '0 16px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
