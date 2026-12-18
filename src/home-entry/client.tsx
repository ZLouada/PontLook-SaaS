// Only direct loads of prerendered homepages use this entry. Components are
// shared with Next and compiled against preact/compat in the homepage bundle.
import { createRoot, hydrateRoot } from 'react-dom/client';
import Navbar from '@/components/layout/Navbar';
import { MixpanelProvider } from '@/components/analytics/MixpanelProvider';
import TrackingBase from '@/components/analytics/TrackingBase';
import Hero from '@/components/home/redesign/Hero';
import Trust from '@/components/home/redesign/Trust';

const page = document.querySelector<HTMLElement>('[data-home-nav]')!;
const { lang, nav, resourcesCard } = JSON.parse(page.dataset.homeNav!);
const islands = new Map(
  Array.from(document.querySelectorAll<HTMLElement>('[data-home-island]'),
    node => [node.dataset.homeIsland!, node] as const)
);

function mount<P extends object>(name: string, Component: React.ComponentType<P>) {
  const host = islands.get(name)!;
  hydrateRoot(host, <Component {...JSON.parse(host.dataset.props!)} />);
}

// Separate hydration work so input and painting can run between sections.
const yieldToBrowser = () => new Promise<void>(resolve => setTimeout(resolve, 0));

mount('Hero', Hero);
await yieldToBrowser();
hydrateRoot(islands.get('Navbar')!, (
  <Navbar nav={nav} lang={lang} resourcesCard={resourcesCard} />
));
await yieldToBrowser();
mount('Trust', Trust);

const enhancements = {
  Problem: async () => mount('Problem', (await import('@/components/home/redesign/Problem')).default),
  Solution: async () => mount('Solution', (await import('@/components/home/redesign/Solution')).default),
  Process: async () => mount('Process', (await import('@/components/home/redesign/Process')).default),
  Quality: async () => mount('Quality', (await import('@/components/home/redesign/Quality')).default),
  FooterCtaCard: async () => mount('FooterCtaCard', (await import('@/components/layout/FooterCtaCard')).default),
};

// The HTML and ordinary links are already functional. Load each interactive
// section one screen ahead, including on restored scroll positions.
const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    observer.unobserve(target);
    const name = target.parentElement!.dataset.homeIsland as keyof typeof enhancements;
    void enhancements[name]();
  }
}, { rootMargin: '1200px 0px' });

for (const name of Object.keys(enhancements)) {
  observer.observe(islands.get(name)!.firstElementChild!);
}

const tracking = document.createElement('div');
document.body.append(tracking);
createRoot(tracking).render(<><MixpanelProvider locale={lang} /><TrackingBase /></>);
