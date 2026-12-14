'use client';

import { useEffect } from 'react';
import { basePath } from '@/lib/shared';

export default function LegacyEnRedirect() {
  useEffect(() => {
    window.location.replace(`${basePath}/`);
  }, []);
  return null;
}
