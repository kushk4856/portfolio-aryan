import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { useToast } from './Toast';

function highlightLine(line, language) {
  if (language === 'sql') {
    const keywords = /\b(SELECT|FROM|WHERE|WITH|AS|JOIN|ON|GROUP BY|ORDER BY|COUNT|ROUND|AVG|SUM|MIN|MAX|DISTINCT|OVER|PARTITION BY|RANGE|BETWEEN|INTERVAL|PRECEDING|AND|CURRENT|ROW|QUALIFY|DESC|ASC|DATE_TRUNC|NULLIF|HAVING)\b/gi;
    return line.split(keywords).map((part, idx) => {
      if (keywords.test(part)) {
        return (
          <span key={idx} style={{ color: '#38bdf8', fontWeight: 600 }}>
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }

  const pyKeywords = /\b(import|from|as|def|return|print|for|in|if|else|True|False|None)\b/g;
  return line.split(pyKeywords).map((part, idx) => {
    if (pyKeywords.test(part)) {
      return (
        <span key={idx} style={{ color: '#c084fc', fontWeight: 600 }}>
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function CodeBlock({ language = 'sql', title, snippet }) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      showToast('Copied ✓');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast('Unable to copy', 'error');
    }
  };

  return (
    <div
      style={{
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-code)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          background: 'rgba(255, 255, 255, 0.04)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Terminal size={14} color="#38bdf8" />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#e2e8f0',
              fontWeight: 500,
            }}
          >
            {title || language.toUpperCase()}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.06)',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            cursor: 'pointer',
          }}
        >
          {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <pre
        style={{
          margin: 0,
          padding: '16px 18px',
          overflowX: 'auto',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          lineHeight: 1.65,
          color: '#e2e8f0',
        }}
      >
        <code>
          {snippet.split('\n').map((line, i) => (
            <div key={i}>{highlightLine(line, language)}</div>
          ))}
        </code>
      </pre>
    </div>
  );
}
