const fs = require('fs');
const data = JSON.parse(fs.readFileSync('.figma_cache.json', 'utf8'));

function findNode(node, id) {
  if (node.id === id) return node;
  if (node.children) {
    for (const c of node.children) {
      const f = findNode(c, id);
      if (f) return f;
    }
  }
  return null;
}

function dump(n, depth = 0) {
  const ind = '  '.repeat(depth);
  let info = `${ind}${n.name} (${n.type})`;
  if (n.characters) info += ` -> "${n.characters.replace(/\n/g, ' ')}"`;
  if (n.fills && n.fills[0]?.color) {
    const c = n.fills[0].color;
    info += ` [fill: rgba(${Math.round(c.r*255)}, ${Math.round(c.g*255)}, ${Math.round(c.b*255)}, ${c.a ?? 1})]`;
  }
  console.log(info);
  (n.children || []).forEach(c => dump(c, depth + 1));
}

const headerLight = findNode(data.document, '1:3051');
console.log('=== HEADER 1:3051 ===');
dump(headerLight);

const headerDark = findNode(data.document, '1:5517');
console.log('=== HEADER DARK 1:5517 ===');
dump(headerDark);
