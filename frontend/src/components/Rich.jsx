// Safe mini-markdown renderer (no raw HTML is ever injected).
// Supports: **bold**, *italic*, `code`, [text](https://link), "# Heading", "## Heading", "- list item".
import { Fragment } from 'react';

const TOKEN = /(\*\*[^*]+?\*\*|\*[^*\n]+?\*|`[^`\n]+?`|\[[^\]\n]+?\]\([^)\s]+?\))/g;
const safeHref = u => (/^(https?:\/\/|mailto:|\/(?!\/))/i.test(u) ? u : null);

function inline(text, prefix = 'i') {
  return text.split(TOKEN).map((part, i) => {
    const key = `${prefix}${i}`;
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={key}>{inline(part.slice(2, -2), key)}</strong>;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={key}>{inline(part.slice(1, -1), key)}</em>;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={key}>{part.slice(1, -1)}</code>;
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) {
      const href = safeHref(m[2]);
      return href ? <a key={key} href={href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">{m[1]}</a> : m[1];
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

const lines = (text, k) => text.split('\n').map((l, i, a) => <Fragment key={`${k}${i}`}>{inline(l, `${k}${i}-`)}{i < a.length - 1 && <br />}</Fragment>);

export default function Rich({ text = '', block = false }) {
  if (!block) return <>{lines(text, 'l')}</>;
  return text.split(/\n{2,}/).filter(b => b.trim()).map((b, i) => {
    const blk = b.trim();
    const h = blk.match(/^(#{1,3})\s+(.+)$/);
    if (h) { const Tag = `h${h[1].length + 1}`; return <Tag key={i}>{inline(h[2], `h${i}-`)}</Tag>; }
    const rows = blk.split('\n');
    if (rows.every(r => /^[-*]\s+/.test(r))) return <ul key={i}>{rows.map((r, j) => <li key={j}>{inline(r.replace(/^[-*]\s+/, ''), `u${i}${j}-`)}</li>)}</ul>;
    return <p key={i}>{lines(blk, `p${i}-`)}</p>;
  });
}
