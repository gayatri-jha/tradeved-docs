import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

type Blog = {
  _id: string;
  Title: string;
  subTitle?: string;
  Description?: string;
  Category?: string;
  Tags?: string[] | string;
  Image?: string;
  createdAt?: string;
};

type Props = {
  blogs: Blog[];
};

function toTagArray(tags: Blog['Tags']): string[] {
  if (!tags) return [];
  return Array.isArray(tags) ? tags : [tags];
}

export default function RemoteBlogIndex({blogs}: Props): React.ReactNode {
  const categories = useMemo(() => {
    const s = new Set<string>();
    for (const b of blogs) {
      const c = (b.Category ?? '').trim();
      if (c) s.add(c);
    }
    return ['All', ...Array.from(s)];
  }, [blogs]);

  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Search input + applied query (to match “Search” button UX)
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return blogs.filter((b) => {
      const matchesCategory =
        activeCategory === 'All' || (b.Category ?? '') === activeCategory;

      const tags = toTagArray(b.Tags).join(' ').toLowerCase();
      const hay =
        `${b.Title ?? ''} ${b.subTitle ?? ''} ${b.Description ?? ''} ${b.Category ?? ''} ${tags}`.toLowerCase();

      const matchesQuery = !q || hay.includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [blogs, activeCategory, query]);

  return (
    <Layout title="Blog" description="TradeVed Blog">
      <main className={styles.page}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.badge}>New: AI feature integrated</div>

            <h1 className={styles.title}>
              Your own <span className={styles.gradientWord}>blogging</span>
              <br />
              platform.
            </h1>

            <p className={styles.subtitle}>
              Read what matters, learn systematically, and explore trading insights from our
              team.
            </p>

            {/* Search */}
            <div className={styles.searchRow}>
              <input
                className={styles.searchInput}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search for blogs"
                aria-label="Search for blogs"
              />
              <button
                className={styles.searchButton}
                type="button"
                onClick={() => setQuery(searchInput)}>
                Search
              </button>
            </div>

            {/* Category pills */}
            <div className={styles.pills}>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  className={clsx(styles.pill, c === activeCategory && styles.pillActive)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className={styles.gridSection}>
          <div className={styles.grid}>
            {filtered.map((b) => {
              const date = b.createdAt ? new Date(b.createdAt).toLocaleDateString() : '';
              const tags = toTagArray(b.Tags).slice(0, 3);

              return (
                <article key={b._id} className={styles.card}>
                  <Link to={`/blog/${b._id}`} className={styles.cardLink}>
                    <div className={styles.cardMedia}>
                      {b.Image ? (
                        // eslint-disable-next-line @docusaurus/no-html-link
                        <img className={styles.cardImg} src={b.Image} alt={b.Title} loading="lazy" />
                      ) : (
                        <div className={styles.cardImgFallback} />
                      )}
                    </div>

                    <div className={styles.cardBody}>
                      <div className={styles.cardTopMeta}>
                        {b.Category ? <span className={styles.category}>{b.Category}</span> : <span />}
                        <span className={styles.date}>{date}</span>
                      </div>

                      <h3 className={styles.cardTitle}>{b.Title}</h3>
                      {b.subTitle ? <p className={styles.cardSubtitle}>{b.subTitle}</p> : null}

                      {tags.length ? (
                        <div className={styles.tags}>
                          {tags.map((t) => (
                            <span key={t} className={styles.tag}>
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          {blogs.length === 0 ? (
            <p className={styles.empty}>
              No blogs found. Create one from your backend first.
            </p>
          ) : null}

          {blogs.length > 0 && filtered.length === 0 ? (
            <p className={styles.empty}>No results. Try a different search/category.</p>
          ) : null}
        </section>
      </main>
    </Layout>
  );
}