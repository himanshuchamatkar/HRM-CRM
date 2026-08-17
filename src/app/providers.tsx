'use client';

import React, { ReactNode } from 'react';
import { DemoProvider } from '../context/DemoContext';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <DemoProvider>
      {children}
    </DemoProvider>
  );
}
