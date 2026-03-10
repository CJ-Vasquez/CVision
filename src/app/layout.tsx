import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Geist_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CVision - Analiza y Optimiza tu CV con Inteligencia Artificial Gratis',
  description:
    'Sube tu currículum y obtén un diagnóstico ATS completo, feedback accionable y preparación para entrevistas usando IA. Optimiza tu CV para conseguir más entrevistas, 100% gratis.',
  keywords: ['CV', 'ATS', 'Inteligencia Artificial', 'Currículum', 'Empleo', 'Entrevistas'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${jakarta.variable} ${geistMono.variable} font-sans antialiased text-foreground bg-background`}>
        {/* Navigation Wrapper (to be added) */}
        <main className="min-h-screen flex flex-col relative z-10">{children}</main>
        {/* Background Effects */}
        <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      </body>
    </html>
  );
}
