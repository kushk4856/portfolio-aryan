import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import ScrollProgress from '../components/ui/ScrollProgress';

export default function BlogPage() {
  const { slug } = useParams();
  const { blog } = portfolio;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog.enabled || blog.posts.length === 0) {
    return (
      <main className="section" style={{ paddingTop: 120, minHeight: '75vh', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <h1>Blog</h1>
          <p style={{ marginTop: 12 }}>Articles are currently hidden.</p>
          <Link to="/" className="btn btn-outline btn-sm" style={{ marginTop: 18 }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  if (slug) {
    const post = blog.posts.find((p) => p.slug === slug) || blog.posts[0];
    return (
      <>
        <ScrollProgress />
        <main className="section" style={{ paddingTop: 120, minHeight: '85vh', position: 'relative', zIndex: 10 }}>
          <div className="container" style={{ maxWidth: 760 }}>
            <Link
              to="/blog"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.88rem',
                color: 'var(--text-secondary)',
                marginBottom: 20,
              }}
            >
              <ArrowLeft size={15} /> All Articles
            </Link>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginBottom: 12,
              }}
            >
              <span>{post.date}</span>
              <span>·</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={13} /> {post.readTime}
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.7rem)', marginBottom: 20 }}>{post.title}</h1>

            <img
              src={post.cover}
              alt={post.title}
              style={{
                width: '100%',
                maxHeight: 340,
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-subtle)',
                marginBottom: 32,
              }}
            />

            <div style={{ display: 'grid', gap: 28 }}>
              {post.content.map((sec, idx) => (
                <section key={idx}>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>{sec.heading}</h2>
                  <p style={{ fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>{sec.body}</p>
                </section>
              ))}
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <main className="section" style={{ paddingTop: 120, minHeight: '85vh', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div style={{ marginBottom: 36 }}>
          <span className="section-tag">// blog</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Analytics <span className="gradient-text">Notes &amp; Guides</span>
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: 22 }}>
          {blog.posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              style={{
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <img
                src={post.cover}
                alt={post.title}
                loading="lazy"
                style={{ width: '100%', height: 180, objectFit: 'cover' }}
              />
              <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {post.date} · {post.readTime}
                </div>
                <h2 style={{ fontSize: '1.15rem' }}>{post.title}</h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{post.excerpt}</p>
                <span style={{ marginTop: 'auto', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
