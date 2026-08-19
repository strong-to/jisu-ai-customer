/** 轻量 Markdown → HTML（演示用，覆盖常见客服回复格式） */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inlineFormat(text) {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

/**
 * @param {string} text
 * @returns {string}
 */
export function renderMarkdown(text) {
  if (!text) return '';

  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');
  const html = [];
  let i = 0;
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { html.push('</ul>'); inUl = false; }
    if (inOl) { html.push('</ol>'); inOl = false; }
  };

  while (i < lines.length) {
    const line = lines[i];
    const ul = line.match(/^\s*[-*]\s+(.+)$/);
    const ol = line.match(/^\s*(\d+)\.\s+(.+)$/);

    if (ul) {
      if (inOl) { html.push('</ol>'); inOl = false; }
      if (!inUl) { html.push('<ul>'); inUl = true; }
      html.push(`<li>${inlineFormat(ul[1])}</li>`);
      i += 1;
      continue;
    }

    if (ol) {
      if (inUl) { html.push('</ul>'); inUl = false; }
      if (!inOl) { html.push('<ol>'); inOl = true; }
      html.push(`<li>${inlineFormat(ol[2])}</li>`);
      i += 1;
      continue;
    }

    closeLists();

    if (!line.trim()) {
      i += 1;
      continue;
    }

    // 合并连续非空非列表行成一段
    const para = [line];
    i += 1;
    while (i < lines.length) {
      const next = lines[i];
      if (!next.trim()) break;
      if (/^\s*[-*]\s+/.test(next) || /^\s*\d+\.\s+/.test(next)) break;
      para.push(next);
      i += 1;
    }
    html.push(`<p>${para.map(inlineFormat).join('<br>')}</p>`);
  }

  closeLists();
  return html.join('');
}
