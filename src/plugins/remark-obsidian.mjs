// Obsidian 꾸밈 문법을 블로그에서도 보이게 해주는 remark 플러그인
// > [!note] 제목     콜아웃 (> [!tip]- 접힘, > [!tip]+ 펼침)
// ==형광펜==         <mark>
// %%주석%%           블로그에서는 숨김

// Obsidian 과 같은 별칭
const ALIAS = {
  summary: 'abstract', tldr: 'abstract',
  hint: 'tip', important: 'tip',
  check: 'success', done: 'success',
  help: 'question', faq: 'question',
  caution: 'warning', attention: 'warning',
  fail: 'failure', missing: 'failure',
  error: 'danger',
  cite: 'quote',
};

// lucide 아이콘 (Obsidian 이 쓰는 것과 같은 모양)
const ICONS = {
  note: [['path', 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'], ['path', 'm15 5 4 4']],
  abstract: [['rect', { x: 8, y: 2, width: 8, height: 4, rx: 1 }], ['path', 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'], ['path', 'M12 11h4M12 16h4M8 11h.01M8 16h.01']],
  info: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', 'M12 16v-4M12 8h.01']],
  todo: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', 'm9 12 2 2 4-4']],
  tip: [['path', 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z']],
  success: [['path', 'M20 6 9 17l-5-5']],
  question: [['circle', { cx: 12, cy: 12, r: 10 }], ['path', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01']],
  warning: [['path', 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'], ['path', 'M12 9v4M12 17h.01']],
  failure: [['path', 'M18 6 6 18M6 6l12 12']],
  danger: [['path', 'M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z']],
  bug: [['path', 'm8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1'], ['path', 'M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4']],
  example: [['path', 'M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13']],
  quote: [['path', 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z']],
};

const CALLOUT = /^\[!([\w-]+)\]([+-]?)[ \t]*/;
const HIGHLIGHT = /==(?=\S)(.*?\S)==/g;
const COMMENT = /%%[\s\S]*?%%/g;

const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });

function icon(type) {
  const shapes = (ICONS[type] ?? ICONS.note).map(([tag, attrs]) =>
    el(tag, typeof attrs === 'string' ? { d: attrs } : attrs),
  );
  return {
    type: 'emphasis',
    data: { hName: 'span', hProperties: { className: ['callout-icon'], ariaHidden: 'true' },
      hChildren: [el('svg', { viewBox: '0 0 24 24' }, shapes)] },
    children: [],
  };
}

// 첫 줄(제목)과 나머지(본문)를 나눈다
function splitTitle(inlines) {
  const title = [];
  const rest = [];
  let inTitle = true;
  for (const c of inlines) {
    if (!inTitle) rest.push(c);
    else if (c.type === 'break') inTitle = false;
    else if (c.type === 'text' && c.value.includes('\n')) {
      const i = c.value.indexOf('\n');
      if (i > 0) title.push({ type: 'text', value: c.value.slice(0, i) });
      if (c.value.length > i + 1) rest.push({ type: 'text', value: c.value.slice(i + 1) });
      inTitle = false;
    } else title.push(c);
  }
  return [title.filter((c) => c.type !== 'text' || c.value.trim()), rest];
}

function toCallout(node) {
  const first = node.children[0];
  const head = first?.type === 'paragraph' && first.children[0];
  const m = head?.type === 'text' && head.value.match(CALLOUT);
  if (!m) return;

  const raw = m[1].toLowerCase();
  const type = ALIAS[raw] ?? raw;
  const fold = m[2];
  head.value = head.value.slice(m[0].length);

  const [title, rest] = splitTitle(first.children);
  if (!title.length) title.push({ type: 'text', value: raw[0].toUpperCase() + raw.slice(1) });
  const body = [...(rest.length ? [{ type: 'paragraph', children: rest }] : []), ...node.children.slice(1)];

  node.data = {
    hName: fold ? 'details' : 'div',
    hProperties: { className: ['callout'], dataCallout: type, open: fold === '+' || undefined },
  };
  node.children = [
    { type: 'paragraph', data: { hName: fold ? 'summary' : 'div', hProperties: { className: ['callout-title'] } },
      children: [icon(type), { type: 'emphasis', data: { hName: 'span' }, children: title }] },
  ];
  if (body.length) {
    node.children.push({ type: 'blockquote', data: { hName: 'div', hProperties: { className: ['callout-content'] } }, children: body });
  }
}

// ==형광펜== 과 %%주석%% 처리
function decorate(value) {
  const text = value.replace(COMMENT, '');
  const out = [];
  let last = 0;
  for (const m of text.matchAll(HIGHLIGHT)) {
    if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) });
    out.push({ type: 'emphasis', data: { hName: 'mark' }, children: [{ type: 'text', value: m[1] }] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children) return;
  if (node.type === 'blockquote') toCallout(node);
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text' && (child.value.includes('==') || child.value.includes('%%'))) next.push(...decorate(child.value));
    else {
      walk(child);
      next.push(child);
    }
  }
  // 주석만 있던 문단은 지운다
  node.children = next.filter((c) => c.type !== 'paragraph' || c.children.length);
}

export default function remarkObsidian() {
  return (tree) => walk(tree);
}
