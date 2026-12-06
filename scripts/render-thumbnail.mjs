import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';

const svgPath = path.resolve('public', 'og-thumbnail.svg');
const ogPngPath = path.resolve('public', 'og-thumbnail.png');
const linkedinPngPath = path.resolve('public', 'linkedin-thumbnail.png');

const svg = fs.readFileSync(svgPath, 'utf8');

const resvg = new Resvg(svg, {
  fitTo: {
    mode: 'width',
    value: 1200,
  },
  font: {
    loadSystemFonts: true,
    defaultFontFamily: 'DejaVu Sans',
  },
});

const pngData = resvg.render();
const pngBuffer = pngData.asPng();

fs.writeFileSync(ogPngPath, pngBuffer);
fs.writeFileSync(linkedinPngPath, pngBuffer);

console.log(`Successfully generated og-thumbnail.png: ${ogPngPath} (${pngBuffer.length} bytes)`);
console.log(`Successfully generated linkedin-thumbnail.png: ${linkedinPngPath} (${pngBuffer.length} bytes)`);
