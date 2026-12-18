import type { ComponentProps } from 'react';

export default function Link({ prefetch, ...props }: ComponentProps<'a'> & { prefetch?: boolean }) {
  return <a {...props} />;
}
