import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

export default function BlogSection() {
  const { blog } = portfolio;
  if (!blog.enabled || blog.posts.length === 0) return null;

  return (
    <section id="blog" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 16,
            marginBottom: 36,
          }}
        >
          <div>
            <span className="section-tag">// notes_and_articles</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              Analytics <span className="gradient-text">Writing & Notes</span>
            </h2>
          </div>

          <Link to="/blog" className="btn btn-outline btn-sm">
            <span>All Articles</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="blog-grid">
          {blog.posts.slice(0, 3).map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="blog-card"
            >
              <Link to={`/blog/${post.slug}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="blog-img-wrap">
                  <img src={post.cover} alt={post.title} loading="lazy" className="blog-img" />
                </div>

                <div style={{ padding: 20, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--text-muted)',
                        marginBottom: 8,
                      }}
                    >
                      <span>{post.date}</span>
                      <span>·</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="blog-card-title">{post.title}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                      {post.excerpt}
                    </p>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {post.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          style={{
                            padding: '2px 9px',
                            borderRadius: 'var(--radius-full)',
                            background: 'var(--bg-surface-elevated)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="blog-read-link">
                      Read <ArrowRight size={14} className="blog-read-arrow" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .blog-card {
          border-radius: var(--radius-lg);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .blog-card:hover {
          border-color: var(--border-active);
          transform: translateY(-4px);
        }
        .blog-img-wrap {
          height: 170px;
          overflow: hidden;
          background: var(--bg-surface-elevated);
        }
        .blog-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }
        .blog-card:hover .blog-img {
          transform: scale(1.06);
        }
        .blog-card-title {
          font-size: 1.08rem;
          color: var(--text-primary);
          background-image: linear-gradient(var(--accent), var(--accent));
          background-size: 0% 2px;
          background-position: 0 100%;
          background-repeat: no-repeat;
          transition: background-size 0.3s ease;
          display: inline;
        }
        .blog-card:hover .blog-card-title {
          background-size: 100% 2px;
        }
        .blog-read-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--accent);
        }
        .blog-read-arrow {
          transition: transform 0.25s ease;
        }
        .blog-card:hover .blog-read-arrow {
          transform: translateX(4px);
        }
        @media (max-width: 960px) {
          .blog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
