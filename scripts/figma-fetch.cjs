/**
 * Utility script to fetch Figma file nodes and design tokens directly
 * using the configured Personal Access Token.
 * 
 * Usage:
 *   node scripts/figma-fetch.js <fileKey-or-url> [nodeId]
 */

const fs = require('fs');
const path = require('path');

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;

if (!FIGMA_API_KEY) {
  console.error('Falta la variable de entorno FIGMA_API_KEY con tu token de Figma.');
  process.exit(1);
}

function parseFigmaUrl(input) {
  if (!input.includes('figma.com')) {
    return { fileKey: input, nodeId: null };
  }
  
  const match = input.match(/figma\.com\/(?:file|design)\/([a-zA-Z0-9]+)/);
  const fileKey = match ? match[1] : null;
  
  const nodeMatch = input.match(/node-id=([0-9%:-]+)/);
  const nodeId = nodeMatch ? decodeURIComponent(nodeMatch[1]) : null;
  
  return { fileKey, nodeId };
}

async function main() {
  const target = process.argv[2];
  let explicitNode = process.argv[3];
  
  if (!target) {
    console.log('Uso: node scripts/figma-fetch.js <URL_o_FileKey_de_Figma> [nodeId]');
    process.exit(1);
  }
  
  const { fileKey, nodeId: urlNodeId } = parseFigmaUrl(target);
  const nodeId = explicitNode || urlNodeId;
  
  if (!fileKey) {
    console.error('Error: No se pudo extraer el fileKey de Figma.');
    process.exit(1);
  }
  
  console.log(`Conectando a Figma API...`);
  console.log(`File Key: ${fileKey}`);
  if (nodeId) console.log(`Node ID: ${nodeId}`);
  
  let endpoint = `https://api.figma.com/v1/files/${fileKey}`;
  if (nodeId) {
    endpoint = `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`;
  }
  
  try {
    const res = await fetch(endpoint, {
      headers: {
        'X-Figma-Token': FIGMA_API_KEY
      }
    });
    
    if (!res.ok) {
      const err = await res.text();
      console.error(`Figma API Error (${res.status}):`, err);
      process.exit(1);
    }
    
    const data = await res.json();
    console.log('✓ Conexión exitosa a Figma.');
    console.log(`Nombre del archivo: ${data.name || 'N/A'}`);
    console.log(`Última modificación: ${data.lastModified || 'N/A'}`);
    
    const outPath = path.resolve(__dirname, '..', '.figma_cache.json');
    fs.writeFileSync(outPath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`Datos exportados en: ${outPath}`);
  } catch (err) {
    console.error('Error de red al conectar con Figma:', err.message);
  }
}

main();
