import type { ComponentProps } from 'react';

// Retain the generated srcset on hydration. An updated navbar icon must also
// replace that srcset when the theme switches on scroll.
export default function Image({ fill, priority, src, ...props }: ComponentProps<'img'> & {
  fill?: boolean;
  priority?: boolean;
}) {
  const icon = src?.startsWith('/images/brand/pontlook-icon-');
  const url = (width: number) => `/_next/image?url=${encodeURIComponent(src!)}&w=${width}&q=75`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt ?? ''} src={icon ? url(64) : src}
    srcSet={icon ? `${url(32)} 1x, ${url(64)} 2x` : undefined}
    style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : undefined} />;
}
