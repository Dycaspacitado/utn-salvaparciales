const fs = require('fs');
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

function extractTextAndStyles(node, depth = 0) {
  const result = [];
  const indent = '  '.repeat(depth);
  
  if (node.type === 'TEXT') {
    result.push(`${indent}[TEXT]: "${node.characters}" (fontSize: ${node.style?.fontSize}, fontWeight: ${node.style?.fontWeight})`);
  } else if (node.type === 'FRAME' || node.type === 'GROUP' || node.type === 'COMPONENT') {
    const bg = node.backgroundColor || (node.fills && node.fills[0]?.color);
    const bgStr = bg ? `rgba(${Math.round(bg.r*255)}, ${Math.round(bg.g*255)}, ${Math.round(bg.b*255)}, ${bg.a !== undefined ? bg.a : 1})` : '';
    result.push(`${indent}[${node.type}] "${node.name}" id:${node.id} ${bgStr}`);
  }

  if (node.children) {
    for (const c of node.children) {
      result.push(...extractTextAndStyles(c, depth + 1));
    }
  }
  return result;
}

const targetFrames = [
  { id: '1:3864', name: 'Seleccion de Materias Modo Claro' },
  { id: '1:5561', name: 'Seleccion de Materias Warm Amber Dark' },
  { id: '15:3560', name: 'Seleccion de Guias Practicas Modo Claro' },
  { id: '9:4872', name: 'Seleccion de Guias Practicas Warm Amber Dark' },
  { id: '1:544', name: 'Comunidad y Consultas Modo Claro' },
  { id: '1:752', name: 'Comunidad y Consultas Warm Amber Dark' }
];

let summary = '';
for (const tf of targetFrames) {
  const node = findNode(data.document, tf.id);
  if (node) {
    summary += `\n========================================\nFRAME: ${tf.name} (${tf.id})\n========================================\n`;
    const lines = extractTextAndStyles(node);
    summary += lines.slice(0, 80).join('\n') + '\n';
  }
}

fs.writeFileSync('scripts/figma-frames-spec.txt', summary, 'utf8');
console.log('Spec written to scripts/figma-frames-spec.txt, length:', summary.length);
