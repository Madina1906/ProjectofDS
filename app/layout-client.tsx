'use client';

import React from 'react';
import { LanguageProvider } from './language-context';
import { Navbar } from '@/components/navbar';
import { Analytics } from '@vercel/analytics/next';

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        {children}
      </main>
      <Analytics />
    </LanguageProvider>
  );
}
