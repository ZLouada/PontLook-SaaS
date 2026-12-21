import Image from 'next/image';
import TrackedLink from '@/components/home/TrackedLink';
import { ArrowUpRight } from '@/components/icons';
import type { LocaleProps, AboutCopy } from './shared';
import s from './WhoRedesign.module.css';

export default function Audiences({
  lang,
  isAr,
  heading,
  copy,
}: LocaleProps & { heading: string; copy: AboutCopy['audiences'] }) {
  const t = (en: string, ar: string) => (isAr ? ar : en);
  const routes = [
    {
      name: t('For companies', 'للشركات'),
      title: t('Find a training partner', 'ابحث عن شريك تدريب'),
      desc: t(
        'Bring us a training need, even if the brief is still taking shape. We’ll help define it and introduce you to relevant providers, free of charge.',
        'شاركنا احتياجك حتى إن لم تكتمل تفاصيله بعد. نساعدك على تحديده ونعرّفك بالمزوّدين المناسبين مجاناً.'
      ),
      url: 'find-training',
      art: '/images/find-training/bridge-f90855b-720.webp',
      width: 720,
      height: 576,
    },
    {
      name: copy.provider.label,
      title: t('Join the network', 'انضم إلى الشبكة'),
      desc: t(
        'Show us what your trainers teach and where you can deliver it. Review the company’s brief before deciding whether to meet.',
        'عرّفنا بخبرات مدرّبيك والأسواق التي تخدمها. اطّلع على طلب الشركة قبل أن تقرّر إن كان اللقاء مناسباً.'
      ),
      url: 'for-providers',
      art: '/images/providers/gateway.webp',
      width: 1254,
      height: 1254,
    },
  ];
  return (
    <section className={`${s.wrap} ${s.audiences}`} id="who-we-serve">
      <h2 data-rv="">{heading}</h2>
      <div className={s.paths}>
        {routes.map((route) => (
          <article key={route.url} data-rv="">
            <TrackedLink
              locale={lang}
              href={`/${lang}/${route.url}`}
              label={route.title}
              section="who_we_are_audiences"
              className={s.route}
            >
              <div className={s.crop}>
                <Image src={route.art} width={route.width} height={route.height} alt="" unoptimized />
              </div>
              <p className={s.label}>{route.name}</p>
              <h3>
                {route.title}
                <ArrowUpRight size={25} aria-hidden />
              </h3>
            </TrackedLink>
            <p>{route.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
