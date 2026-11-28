import { useRef } from 'react';

// A textarea with Bold / Italic / Link buttons that wrap the selected text.
export default function RichField({ label, value, onChange, rows = 4, placeholder, hint, tall }) {
  const ref = useRef(null);

  function wrap(before, after = before, fallback = 'text') {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = value.slice(s, e) || fallback;
    const next = value.slice(0, s) + before + selected + after + value.slice(e);
    onChange(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + before.length, s + before.length + selected.length); });
  }
  const link = () => {
    const url = window.prompt('Link address (https://…)', 'https://');
    if (url && url !== 'https://') wrap('[', `](${url})`, 'link text');
  };
  const line = prefix => {
    const el = ref.current;
    const s = el ? el.selectionStart : value.length;
    const start = value.lastIndexOf('\n', s - 1) + 1;
    onChange(value.slice(0, start) + prefix + value.slice(start));
  };

  return (
    <label className="rich-field">
      {label}
      <div className="toolbar" role="toolbar" aria-label="Formatting">
        <button type="button" onClick={() => wrap('**')} title="Bold" aria-label="Bold"><b>B</b></button>
        <button type="button" onClick={() => wrap('*')} title="Italic" aria-label="Italic"><i>I</i></button>
        <button type="button" onClick={link} title="Link" aria-label="Link">🔗</button>
        {tall && <button type="button" onClick={() => line('# ')} title="Heading" aria-label="Heading">H</button>}
        {tall && <button type="button" onClick={() => line('- ')} title="Bullet list" aria-label="Bullet list">• List</button>}
      </div>
      <textarea ref={ref} className={tall ? 'tall' : ''} rows={rows} value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} />
      {hint && <small>{hint}</small>}
    </label>
  );
}
