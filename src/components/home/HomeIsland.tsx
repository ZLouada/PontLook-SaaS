import type { ReactElement } from 'react';

// The static homepage build uses the same public props and markup as Next.
// Keep the wrapper out of layout, including sticky and grid calculations.
export default function HomeIsland({ name, children }: {
  name: string;
  children: ReactElement;
}) {
  return (
    <div style={{ display: 'contents' }} data-home-island={name} data-props={JSON.stringify(children.props)}>
      {children}
    </div>
  );
}
