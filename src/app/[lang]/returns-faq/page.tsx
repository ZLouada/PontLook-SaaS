import { redirect } from 'next/navigation';

export default async function ReturnsFaqPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const base = lang.startsWith('ar') ? 'ar' : 'en';
  redirect(`/${base}/faq`);
}
