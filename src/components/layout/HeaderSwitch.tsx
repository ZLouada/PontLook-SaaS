'use client';

import type { ComponentProps } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import HomeNav from '@/components/home/HomeNav';

type NavbarProps = ComponentProps<typeof Navbar>;

export default function HeaderSwitch({ lang, resourcesCard }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;

  if (isHome) {
    return <HomeNav lang={lang} />;
  }

  return <Navbar lang={lang} resourcesCard={resourcesCard} />;
}
