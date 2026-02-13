import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

import type {Props} from '@theme/BlogListPage';

type BlogItem = Props['items'][number];

function getItemTitle(item: BlogItem) {
  return item.content.metadata.title ?? item.content.frontMatter.title ?? 'Untitled';
}

function getItemDescription(item: BlogItem) {
  return (
    item.content.metadata.description ??
    (typeof item.content.frontMatter.description === 'string'
      ? item.content.frontMatter.description
      : '') ??
    ''
  );
}

function getItemImage(item: BlogItem) {
  // Docusaurus supports `image` in blog front matter
  // https://docusaurus.io/docs/blog#blog-post-front-matter
  const img = item.content.frontMatter.image;
  return typeof img === 'string' ? img : undefined;
}

function getItemTags(item: BlogItem) {
  return item.content.metadata.tags ?? [];
}

export default function BlogListPage(props: Props): React.ReactNode {
  const {siteConfig} = useDocusaurusContext();

  const {items} = props;

  const allTagLabels = useMemo(() => {
    const s = new Set<string>();
    for (const it of items) {
      for (const t of getItemTags(it)) s.add(t.label);
    }
    return ['All', ...Array.from(s)];
  }, [items]);

  const [activeTag, setActiveTag] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    return items.filter((it) => {
      const title = getItemTitle(it).toLowerCase();
      const desc = getItemDescription(it).toLowerCase();
      const tagLabels = getItemTags(it).map((t) => t.label.toLowerCase());

      const matchesQuery = !q || title.includes(q) || desc.includes(q) || tagLabels.some((x) => x.includes(q));
      const matchesTag = activeTag === 'All' || getItemTags(it).some((t) => t.label === activeTag);

      return matchesQuery && matchesTag;
    });
  }, [items, activeTag, query]);

  return (
    <Layout title="Blog" description="Read the latest updates from our team.">
      <main className={styles.page}>
        {/* Hero */}
        <section className={styles.hero}>
          <h1 className={styles.title}>{siteConfig.title} blog</h1>
          <p className={styles.subtitle}>Read the latest blogs from our team.</p>
        </section>

        {/* Tabs */}
        <section className={styles.tabsWrap}>
          <div className={styles.tabs}>
            {allTagLabels.map((t) => (
              <button
                key={t}
                className={t === activeTag ? styles.tabActive : styles.tab}
                onClick={() => setActiveTag(t)}
                type="button">
                {t}
              </button>
            ))}
          </div>
        </section>

        {/* Search */}
        <section className={styles.searchWrap}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon} aria-hidden>
              ⌕
            </span>
            <input
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search here..."
              aria-label="Search blog posts"
            />
          </div>
        </section>

        {/* Posts */}
        <section className={styles.content}>
          <h2 className={styles.sectionTitle}>Latest articles</h2>

          {filteredItems.length === 0 ? (
            <p className={styles.empty}>No posts found.</p>
          ) : (
            <div className={styles.grid}>
              {filteredItems.map((it) => {
                const {permalink, date, readingTime} = it.content.metadata;
                const title = getItemTitle(it);
                const desc = getItemDescription(it);
                const img = getItemImage(it);

                return (
                  <article key={permalink} className={styles.card}>
                    <Link to={permalink} className={styles.cardLink}>
                      <div className={styles.cardMedia}>
                        {img ? (
                          // eslint-disable-next-line @docusaurus/no-html-link
                          <img className={styles.cardImg} src={img} alt={title} loading="lazy" />
                        ) : (
                          <div className={styles.cardPlaceholder} />
                        )}
                      </div>

                      <div className={styles.cardBody}>
                        <h3 className={styles.cardTitle}>{title}</h3>
                        {desc ? <p className={styles.cardDesc}>{desc}</p> : null}

                        <div className={styles.cardMeta}>
                          <span>{new Date(date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{Math.max(1, Math.round(readingTime ?? 1))} min read</span>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </Layout>
  );
}