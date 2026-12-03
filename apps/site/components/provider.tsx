'use client';
import SearchDialog from '@/components/search';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

// The docs stay light, like the hub. The hub at / and the topic pages are
// plain HTML in site/, not part of this app.
export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider search={{ SearchDialog }} theme={{ forcedTheme: 'light', defaultTheme: 'light' }}>
      {children}
    </RootProvider>
  );
}
