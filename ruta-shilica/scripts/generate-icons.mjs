import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public')
const navy = '#073B60'
const paper = '#F7F3E9'

const symbol = await readFile(resolve(outDir, 'logo-ruta-shilica.svg'), 'utf8')
const inverted = symbol.replace(/#073B60|#F7F3E9/g, (color) => color === navy ? paper : navy)
const inverseArt = inverted.slice(inverted.indexOf('>') + 1, inverted.lastIndexOf('</svg>'))
const viewBox = symbol.match(/viewBox="([^"]+)"/)?.[1]
if (!viewBox) throw new Error('El símbolo debe tener viewBox.')

function iconSvg(size, scale, rounded = false) {
  const side = Math.round(size * scale)
  const offset = (size - side) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${rounded ? size * 0.22 : 0}" fill="${navy}"/>
  <svg x="${offset}" y="${offset}" width="${side}" height="${side}" viewBox="${viewBox}">${inverseArt}</svg>
</svg>\n`
}

async function render(name, size, scale) {
  const svg = iconSvg(size, scale)
  await writeFile(resolve(outDir, `${name}.svg`), svg, 'utf8')
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(outDir, `${name}.png`))
}

await mkdir(outDir, { recursive: true })
await Promise.all([
  writeFile(resolve(outDir, 'logo-ruta-shilica-invertido.svg'), inverted, 'utf8'),
  writeFile(resolve(outDir, 'favicon.svg'), iconSvg(64, 0.85, true), 'utf8'),
  writeFile(resolve(outDir, 'icon-source.svg'), iconSvg(512, 0.84), 'utf8'),
  render('pwa-192x192', 192, 0.84),
  render('pwa-512x512', 512, 0.84),
  render('pwa-maskable-512x512', 512, 0.7),
  render('apple-touch-icon', 180, 0.81),
])
