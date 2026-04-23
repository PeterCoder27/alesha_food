import { useEffect } from 'react';

interface SEOConfig {
  title: string;
  description?: string;
}

// ─────────────────────────────────────────────
// useSEO — Dynamic meta tag management per page
// ─────────────────────────────────────────────

export function useSEO({ title, description }: SEOConfig): void {
  useEffect(() => {
    const fullTitle = `${title} | Alesha Food – Pucallpa`;
    document.title = fullTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
