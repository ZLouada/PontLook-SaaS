'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Search, X } from '@/components/icons';
import type { AdaptedArticle } from '@/lib/payload/resources';
import s from './Blog.module.css';

type Post = Pick<
  AdaptedArticle,
  'slug' | 'title' | 'category' | 'date' | 'readTime' | 'excerpt'
> & { author: string };

function ViewIcon({ list }: { list: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      aria-hidden
    >
      {list ? (
        <path d="M2 4h1m4 0h11M2 10h1m4 0h11M2 16h1m4 0h11" />
      ) : (
        [
          [2, 2],
          [12, 2],
          [2, 12],
          [12, 12],
        ].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="6" height="6" rx="1.25" />)
      )}
    </svg>
  );
}

export default function BlogLibrary({
  posts,
  lang,
  isAr,
}: {
  posts: Post[];
  lang: string;
  isAr: boolean;
}) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [list, setList] = useState(false);
  const topics = Array.from(new Set(posts.map((post) => post.category).filter(Boolean)));
  const term = query.trim().toLowerCase();
  const filtered = posts.filter(
    (post) =>
      (!topic || post.category === topic) &&
      [post.title, post.excerpt, post.category, post.author].some((text) =>
        text?.toLowerCase().includes(term),
      ),
  );
  const browsing = !topic && !term;
  const searchLabel = isAr ? 'ابحث في المقالات' : 'Search articles';
  const resources = '/' + lang + '/resources';
  return (
    <>
      <header className={s.mast}>
        <h1>
          {isAr ? 'مدونة بونت لوك' : 'PontLook Blog'}
          <span aria-hidden>.</span>
        </h1>
        <div role="search" className={s.search}>
          <Search size={20} aria-hidden />
          <input
            aria-label={searchLabel}
            placeholder={searchLabel}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label={isAr ? 'مسح البحث' : 'Clear search'} onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          )}
        </div>
      </header>
      <div className={s.tools}>
        <div className={s.topics} role="group" aria-label={isAr ? 'المواضيع' : 'Topics'}>
          {['', ...topics].map((name) => (
            <button key={name} aria-pressed={topic === name} onClick={() => setTopic(name)}>
              {name || (isAr ? 'كل المقالات' : 'All articles')}
            </button>
          ))}
        </div>
        <div className={s.views} role="group" aria-label={isAr ? 'طريقة العرض' : 'Article layout'}>
          {[false, true].map((mode) => (
            <button
              key={String(mode)}
              aria-label={
                mode ? (isAr ? 'عرض القائمة' : 'List view') : isAr ? 'عرض الشبكة' : 'Grid view'
              }
              aria-pressed={mode === list}
              onClick={() => setList(mode)}
            >
              <ViewIcon list={mode} />
            </button>
          ))}
        </div>
      </div>
      <section
        aria-label={isAr ? 'مقالات التدريب والتطوير' : 'Corporate training and L&D articles'}
      >
        <p className={s.count} role="status">
          {!browsing &&
            (isAr
              ? 'نتائج البحث (' + filtered.length + ')'
              : filtered.length + (filtered.length === 1 ? ' article' : ' articles'))}
        </p>
        <div className={list ? s.list : s.grid}>
          {filtered.map((post, index) => {
            const featured = browsing && !list && index === 0;
            return (
              <article key={post.slug} className={featured ? s.feature : s.story}>
                <Link
                  href={resources + '/blog/' + post.slug}
                  prefetch={false}
                  aria-label={post.title}
                >
                  <div className={s.copy}>
                    <div className={s.label}>
                      {featured && <strong>{isAr ? 'مقال مميز' : 'Featured'}</strong>}
                      {post.category}
                    </div>
                    <h2 dir="auto">{post.title}</h2>
                    {post.excerpt && <p dir="auto">{post.excerpt}</p>}
                    <div className={s.meta}>
                      {list && post.author && <span className={s.author}>{post.author}</span>}
                      {post.date && <span>{post.date}</span>}
                      {post.readTime && (
                        <span>
                          <Clock size={15} aria-hidden /> {post.readTime}
                        </span>
                      )}
                    </div>
                    <span className={s.open}>
                      {featured && (isAr ? 'اقرأ المقال' : 'Read article')}{' '}
                      <ArrowUpRight size={20} aria-hidden />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
        {!filtered.length && (
          <div className={s.empty}>
            <h2>
              {posts.length
                ? isAr
                  ? 'لا توجد مقالات مطابقة'
                  : 'No matching articles'
                : isAr
                  ? 'ستُنشر المقالات هنا'
                  : 'New articles will appear here'}
            </h2>
            {posts.length ? (
              <button
                onClick={() => {
                  setTopic('');
                  setQuery('');
                }}
              >
                {isAr ? 'عرض كل المقالات' : 'Show all articles'}
              </button>
            ) : (
              <Link href={resources}>{isAr ? 'العودة للموارد' : 'Back to resources'}</Link>
            )}
          </div>
        )}
      </section>
    </>
  );
}
