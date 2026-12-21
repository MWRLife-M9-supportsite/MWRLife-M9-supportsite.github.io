// 動画／資料の切り替え（#pdf などを付けたリンクで、開く面を指定できる）
const tabs = [...document.querySelectorAll('[data-tab]')], panels = [...document.querySelectorAll('[data-panel]')];
function pick(k) {
  if (!panels.some(p => p.dataset.panel === k)) k = panels[0]?.dataset.panel;
  panels.forEach(p => p.hidden = p.dataset.panel !== k);
  tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.tab === k));
  document.querySelectorAll('video').forEach(v => v.pause());
}
if (panels.length) {
  tabs.forEach(t => t.onclick = () => { history.replaceState(null, '', '#' + t.dataset.tab); pick(t.dataset.tab); });
  addEventListener('hashchange', () => pick(location.hash.slice(1)));
  pick(location.hash.slice(1));
}
// 人に送る
const line = document.getElementById('line'), copy = document.getElementById('copy');
if (line) {
  const url = location.href.split('#')[0], text = document.querySelector('h1').textContent + '\n' + url;
  line.href = 'https://line.me/R/share?text=' + encodeURIComponent(text);
  copy.onclick = async () => {
    const msg = document.getElementById('copied');
    try { await navigator.clipboard.writeText(url); msg.textContent = 'コピーしました。LINEやメールに貼り付けて送れます。'; }
    catch { msg.textContent = 'コピーできませんでした。このリンクを長押ししてコピーしてください： ' + url; }
  };
}
// リンクやメールアドレスのコピー
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
  const t = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'コピーしました'; }
  catch { prompt('長押ししてコピーしてください', b.dataset.copy); }
  setTimeout(() => b.textContent = t, 2500);
});
// 見たいところから見る
document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
  const v = document.querySelector('video'); v.currentTime = +b.dataset.t; v.play(); v.scrollIntoView({ block: 'center' });
});
