// Obsidian 위키링크 [[문서]] 를 블로그 글 링크로 바꿔주는 remark 플러그인
// [[문서]]  [[문서|보여줄 글자]]  [[문서#제목]]  [[문서#제목|보여줄 글자]] 지원
import { readdirSync } from 'node:fs';
import { join, relative, extname, basename, sep } from 'node:path';
import { slug } from 'github-slugger';

const CONTENT_DIR = 'src/content/blog';
const WIKILINK = /(?<!!)\[\[([^\[\]]+?)\]\]/g;

// Astro glob 로더와 같은 규칙으로 글 id 를 만든다 (경로 조각마다 github-slugger)
function toId(file) {
  const rel = relative(CONTENT_DIR, file);
  return rel
    .slice(0, -extname(rel).length)
    .split(sep)
    .map((s) => slug(s))
    .join('/')
    .replace(/\/index$/, '');
}

function collect(dir, map) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) collect(full, map);
    else if (/\.mdx?$/.test(e.name)) {
      const name = basename(e.name, extname(e.name));
      if (map.has(name)) console.warn(`[wikilink] 파일 이름이 겹침: ${name}`);
      map.set(name, `/blog/${toId(full)}/`);
    }
  }
  return map;
}

function toNodes(value) {
  const out = [];
  let last = 0;
  for (const m of value.matchAll(WIKILINK)) {
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    const [target, alias] = m[1].split('|');
    const [page, heading] = target.split('#');
    const label = (alias ?? (page || heading)).trim();
    const url = page ? links().get(page.trim()) : '';
    if (url === undefined) {
      console.warn(`[wikilink] 글을 찾을 수 없음: [[${m[1]}]]`);
      out.push({ type: 'text', value: label });
    } else {
      const hash = heading ? `#${slug(heading.trim())}` : '';
      out.push({ type: 'link', url: url + hash, children: [{ type: 'text', value: label }] });
    }
    last = m.index + m[0].length;
  }
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

// 개발 서버에서 새 글을 추가해도 반영되도록 매번 다시 읽는다 (글 수가 적어서 충분히 빠름)
let cache;
const links = () => (cache ??= collect(CONTENT_DIR, new Map()));

// [보여줄 글자](파일이름.md) 같은 일반 마크다운 링크도 블로그 글 주소로 바꾼다
const MD_LINK = /^(?![a-z][a-z0-9+.-]*:|\/)([^#?]+?)\.mdx?(#.*)?$/i;

function fixMdLink(node) {
  const m = node.url.match(MD_LINK);
  if (!m) return;
  const page = basename(decodeURI(m[1]));
  const url = links().get(page);
  if (url === undefined) {
    console.warn(`[wikilink] 글을 찾을 수 없음: ${node.url}`);
    return;
  }
  const hash = m[2] ? `#${slug(decodeURIComponent(m[2].slice(1)))}` : '';
  node.url = url + hash;
}

function walk(node) {
  if (!node.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === 'text' && child.value.includes('[[')) next.push(...toNodes(child.value));
    else {
      if (child.type === 'link') fixMdLink(child);
      else walk(child);
      next.push(child);
    }
  }
  node.children = next;
}

export default function remarkWikilink() {
  return (tree) => {
    cache = undefined;
    walk(tree);
  };
}
