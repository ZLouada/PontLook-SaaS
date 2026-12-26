import type { Metadata } from 'next';
import { providerIcons } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  icons: providerIcons,
};

export default function ForProvidersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
