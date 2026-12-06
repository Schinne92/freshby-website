/**
 * Kleiner Markdown-Umsetzer für Impressum und Datenschutz. Kann nur, was die Texte in content/ nutzen:
 * Überschriften (#, ##, ###), Absätze, Listen (-), **fett**, `Code`, Links, E-Mail-Adressen, Zeilenumbruch mit zwei Leerzeichen.
 */
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function inline(text: string): string {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/(https:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1">$1</a>')
    .replace(/([\w.+-]+@[\w-]+\.[\w.]+\w)/g, '<a href="mailto:$1">$1</a>')
    .replace(/ {2}\n/g, '<br>\n');
}

export function renderMarkdown(markdown: string): string {
  return markdown
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n');
      if (block.startsWith('# ')) return `<h1>${inline(block.slice(2).trim())}</h1>`;
      if (block.startsWith('### ')) return `<h3>${inline(block.slice(4).trim())}</h3>`;
      if (block.startsWith('## ')) return `<h2>${inline(block.slice(3).trim())}</h2>`;
      if (lines.every((line) => line.startsWith('- '))) {
        return `<ul>\n${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join('\n')}\n</ul>`;
      }
      return `<p>${inline(block)}</p>`;
    })
    .join('\n');
}
