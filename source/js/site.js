const root = document.documentElement;
const menu = document.querySelector('#menu');
const nav = document.querySelector('#primary');
const mast = document.querySelector('.mast');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const sky = document.querySelector('.sky');
const mode = document.querySelector('#mode');

function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggleNav(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleNav(false);
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !document.querySelector('dialog[open]') &&
      !event.target.matches('textarea,input,[contenteditable]')) {
    event.preventDefault();
    document.querySelector('[data-dialog="search"]').click();
  }
});

mode.onclick = () => {
  root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('junshi-color', root.dataset.mode); } catch {}
};

if (sky) {
  const stars = sky.querySelector('.stars');
  for (let i = 0; i < 68; i++) {
    const star = document.createElement('i');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 95 + '%';
    star.style.animationDelay = -Math.random() * 6 + 's';
    stars.append(star);
  }
  const onScroll = () => {
    mast.classList.toggle('solid', scrollY > 40);
    const offset = motion.matches ? 0 : Math.min(scrollY, sky.offsetHeight) * .15;
    sky.style.setProperty('--shift', offset + 'px');
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  motion.addEventListener('change', onScroll);
  onScroll();
}

const query = document.querySelector('#query');
const results = document.querySelector('#matches');
let entries;
async function loadSearch() {
  if (entries) return;
  results.textContent = '正在加载文章…';
  try {
    const response = await fetch('/search.xml');
    if (!response.ok) throw Error();
    const parser = new DOMParser();
    const xml = parser.parseFromString(await response.text(), 'application/xml');
    if (xml.querySelector('parsererror')) throw Error();
    entries = Array.from(xml.querySelectorAll('entry'), entry => {
      const title = entry.querySelector('title').textContent;
      const url = entry.querySelector('url').textContent;
      const content = entry.querySelector('content')?.textContent || '';
      const template = document.createElement('template');
      template.innerHTML = content;
      const body = template.content.textContent.replace(/\s+/g, ' ');
      const tags = Array.from(entry.querySelectorAll('tag,category'), el=>el.textContent);
      return {title, url, body, index:[title, ...tags, body].join(' ').toLowerCase()};
    });
    renderSearch();
  } catch {
    results.textContent = '未能加载搜索，请重新打开搜索或浏览归档。';
  }
}
function renderSearch() {
  if (!entries) return;
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  results.replaceChildren();
  for (const item of entries) {
    if (!terms.every(term => item.index.includes(term))) continue;
    const link = document.createElement('a');
    link.href = item.url;
    link.textContent = item.title;
    const start = Math.max(0, item.body.toLowerCase().indexOf(terms[0]) - 24);
    const excerpt = document.createElement('small');
    excerpt.textContent = (start ? '…' : '') + item.body.slice(start,start+85);
    link.append(excerpt);
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = '没找到相关文章，试着换个关键词。';
}
query.oninput = renderSearch;
for (const button of document.querySelectorAll('[data-dialog]')) {
  button.onclick = () => {
    document.getElementById(button.dataset.dialog).showModal();
    if (button.dataset.dialog === 'search') {
      query.select();
      loadSearch();
    }
  };
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    }
  };
}

const outline = document.querySelector('.reading details');
if (outline) {
  const narrow = matchMedia('(max-width: 950px)');
  const setOutline = () => { outline.open = !narrow.matches; };
  setOutline();
  narrow.addEventListener('change', setOutline);
  const links = Array.from(outline.querySelectorAll('a'));
  const headings = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  const highlight = () => {
    const current = headings.findLastIndex(node=>node && node.getBoundingClientRect().top <= 120);
    links.forEach((link, i) => link.classList.toggle('active', i === current));
  };
  highlight();
  window.addEventListener('scroll',highlight,{passive:true});
}
const zoom = document.getElementById('zoom');
if (zoom) {
  for (const img of document.querySelectorAll('.prose img')) {
    if (img.closest('a,button')) continue;
    const trigger = document.createElement('button');
    trigger.className='enlarge';
    trigger.ariaLabel='放大图片 ' + img.alt;
    img.replaceWith(trigger);
    trigger.append(img);
    trigger.onclick = () => {
      zoom.querySelector('img').src = img.src;
      zoom.querySelector('p').textContent = img.alt;
      zoom.showModal();
    };
  }
  for (const table of document.querySelectorAll('.prose table')) {
    if (table.closest('figure.highlight')) continue;
    const scroll = document.createElement('div');
    scroll.className = 'table-wrap';
    table.replaceWith(scroll);
    scroll.append(table);
  }
  for (const block of document.querySelectorAll('figure.highlight')) {
    const copy = document.createElement('button');
    copy.textContent = '复制';
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(block.querySelector('.code').innerText);
        copy.textContent = '已复制';
      } catch { copy.textContent = '请选中代码复制'; }
      setTimeout(()=>copy.textContent='复制', 2000);
    };
    block.prepend(copy);
  }
}
