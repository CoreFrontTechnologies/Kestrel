import { useEffect } from 'react';

interface MetaHeadProps {
  title: string;
  description: string;
}

export const MetaHead: React.FC<MetaHeadProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = `${title} — Kestrel`;
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', description);
      document.head.appendChild(metaDesc);
    }

    // Scroll to top on page mount
    window.scrollTo(0, 0);
  }, [title, description]);

  return null;
};
