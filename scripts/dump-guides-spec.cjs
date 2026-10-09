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
    result.push(`${indent}[TEXT]: "${node.characters.replace(/\n/g, ' ')}" (fontSize: ${node.style?.fontSize}, fontWeight: ${node.style?.fontWeight})`);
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

const n1 = findNode(data.document, '15:3560');
if (n1) fs.writeFileSync('scripts/spec-15-3560.txt', extractTextAndStyles(n1).join('\n'), 'utf8');

const n2 = findNode(data.document, '9:4872');
if (n2) fs.writeFileSync('scripts/spec-9-4872.txt', extractTextAndStyles(n2).join('\n'), 'utf8');

console.log('Successfully wrote spec-15-3560.txt and spec-9-4872.txt');
