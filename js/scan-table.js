// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// THE ONE TABLE (ROAD-3494): the decoded-symbol log is an APKTable
// (vendor/apk-table, held to /FrontEnd/shared by check.sh webshared), so any
// script reaches it as APKTable.get('scan-history'). Every cell is text or a
// Node built here — a decoded string is whatever the label said, never markup.
function scanTable(host) {
  const span = (text, cls, style) => {
    const s = document.createElement('span');
    s.textContent = text == null ? '' : String(text);
    if (cls) s.className = cls;
    if (style) s.setAttribute('style', style);
    return s;
  };
  return APKTable.create(host, {
    id: 'scan-history',
    editable: false,
    searchPlaceholder: 'Filter scans',
    empty: 'No symbols decoded yet. Open the camera or take a photo of a label.',
    columns: [
      { key: 'time', label: 'Time', render: (v) => span(v, '', 'font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);') },
      { key: 'format', label: 'Format', render: (v, r) => (r.miss ? '—' : span(String(v || '').toUpperCase(), 'format-badge')) },
      { key: 'code', label: 'Decoded String', render: (v, r) => (r.miss ? span('no QR / DataMatrix / Code 128 found', '', 'color:var(--warning);') : span(v, 'code-text')) },
      { key: 'source', label: 'Source', render: (v) => span(v, '', 'color:#cbd5e1;font-size:0.82rem;') },
    ],
    rows: [],
  });
}
