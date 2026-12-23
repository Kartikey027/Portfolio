import { useEffect } from 'react';

export default function PageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — KARTIKEY.SYS` : 'Kartikey Saxena — KARTIKEY.SYS';
    document.title = fullTitle;

    if (!description) return;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);

  return null;
}
