const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync('.figma_cache.json', 'utf8'));

function findNode(node, id) {
  if (node.id === id) return node;
  if (node.children) {
    for (const c of node.children) {
      const found = findNode(c, id);
      if (found) return found;
    }
  }
  return null;
}

function extractNodeTree(node, depth = 0) {
  const indent = '  '.repeat(depth);
  const lines = [];

  if (node.type === 'TEXT') {
    const style = node.style || {};
    lines.push(`${indent}[TEXT] "${node.characters.replace(/\n/g, ' ')}" (size: ${style.fontSize}, weight: ${style.fontWeight})`);
  } else {
    const fills = node.fills || [];
    const bg = fills[0]?.color ? `rgba(${Math.round(fills[0].color.r*255)}, ${Math.round(fills[0].color.g*255)}, ${Math.round(fills[0].color.b*255)}, ${fills[0].color.a ?? 1})` : '';
    lines.push(`${indent}[${node.type}] "${node.name}" (${node.id}) ${bg}`);
  }

  if (node.children) {
    for (const c of node.children) {
      lines.push(...extractNodeTree(c, depth + 1));
    }
  }
  return lines;
}

const outDir = path.resolve(__dirname, 'figma-full-specs');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const page = data.document.children[0];
console.log(`Exportando ${page.children.length} frames de Figma...`);

const catalog = [];
for (const frame of page.children) {
  const safeName = frame.name.replace(/[^a-zA-Z0-9_\-]/g, '_').toLowerCase();
  const filePath = path.join(outDir, `${frame.id.replace(':', '_')}_${safeName}.txt`);
  const tree = extractNodeTree(frame);
  fs.writeFileSync(filePath, tree.join('\n'), 'utf8');
  catalog.push({
    id: frame.id,
    name: frame.name,
    file: path.basename(filePath),
    lines: tree.length
  });
}

fs.writeFileSync(path.join(outDir, 'catalog.json'), JSON.stringify(catalog, null, 2), 'utf8');
console.log(`✓ Exportación completa: ${catalog.length} especificaciones de frames guardadas en scripts/figma-full-specs/`);
