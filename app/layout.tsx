import './globals.css';
import type { Metadata } from 'next';
import { NextAuthProvider } from 'next-auth';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { AuthProvider } from '@/components/auth/auth-provider';
import { LayoutProvider } from '@/components/layout/layout-provider';
import { CanvasProvider } from '@/components/canvas/canvas-provider';
import { HistoryProvider } from '@/components/history/history-provider';
import { AIProvider } from '@/components/ai/ai-provider';

export const metadata: Metadata = {
  title: 'Dodo Code - AI Website Builder',
  description: 'The modern AI-powered website builder platform',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <NextAuthProvider>
          <AuthProvider>
            <ThemeProvider>
              <LayoutProvider>
                <CanvasProvider>
                  <HistoryProvider>
                    <AIProvider>
                      <div className="min-h-screen">{children}</div>
                    </AIProvider>
                  </HistoryProvider>
                </CanvasProvider>
              </LayoutProvider>
            </ThemeProvider>
          </AuthProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}