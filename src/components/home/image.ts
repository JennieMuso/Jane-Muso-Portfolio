import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { imageUrl, imageSrcSet } from '../../lib/image';

// Match the studio's exported originals to Sanity's content hashes at build time.
// New or replaced work automatically uses the responsive CDN version.
const originals = new Map<string, string>();
const folder = 'public/assets/case-studies';
const files = readdirSync(folder).filter(name => /-(desktop|hero)\.webp$/.test(name));
for (const file of [...files.map(name => `${folder}/${name}`), 'public/assets/jennie-portrait-preview.jpg']) {
  const hash = createHash('sha1').update(readFileSync(file)).digest('hex');
  originals.set(hash, file.slice('public'.length));
}

export function homeImage(source: string, widths: number[]) {
  const hash = source.match(/\/([a-f0-9]{40})-\d+x\d+\./)?.[1];
  const local = hash && originals.get(hash);
  if (local) return { src: local };
  return { src: imageUrl(source, widths[widths.length - 1]), srcset: imageSrcSet(source, widths) };
}
