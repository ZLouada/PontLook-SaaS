import { useEffect, type ComponentProps } from 'react';

// TrackingBase controls consent. Honor the same load ordering on full page visits.
export default function Script({ id, src, nonce, strategy, dangerouslySetInnerHTML }: ComponentProps<'script'> & {
  strategy?: string;
}) {
  const text = dangerouslySetInnerHTML?.__html;
  useEffect(() => {
    const insert = () => {
      if (!id || document.getElementById(id)) return;
      const script = document.createElement('script');
      script.id = id;
      if (nonce) script.nonce = nonce;
      if (src) script.src = src;
      else if (text) script.text = String(text);
      document.head.append(script);
    };
    if (strategy !== 'lazyOnload' || document.readyState === 'complete') insert();
    else window.addEventListener('load', insert, { once: true });
    return () => window.removeEventListener('load', insert);
  }, [id, src, nonce, strategy, text]);
  return null;
}
