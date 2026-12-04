/**
 * Builds web-ready derivatives from the untouched originals in /cloth_images.
 * Run with: npm run images
 *
 * For each source photo we produce:
 *   <slug>-1400.jpg/.webp   full frame, long edge 1400 (product page)
 *   <slug>-800.jpg/.webp    long edge 800 (grids, cards)
 *   <slug>-detail.jpg/.webp square centre crop (second product view)
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'cloth_images')
const out = path.join(root, 'public', 'images')

const sources = [
  { slug: 'switchback-cyclone-spiral', file: 'clar1.jpg' },
  { slug: 'switchback-cyclone-dotted', file: 'clar2.jpg' },
  { slug: 'reverse-cyclone-dotted', file: 'clar3.jpg' },
  { slug: 'switchback-rainbow-longsleeve', file: 'clar4.jpg' },
]

const jpeg = { quality: 82, mozjpeg: true, progressive: true }
const webp = { quality: 78, effort: 5 }

async function build() {
  await mkdir(out, { recursive: true })

  for (const { slug, file } of sources) {
    const input = path.join(src, file)
    const meta = await sharp(input).metadata()

    for (const width of [1400, 800]) {
      if (meta.width <= width) continue
      const base = sharp(input).resize({ width, withoutEnlargement: true })
      await base.clone().jpeg(jpeg).toFile(path.join(out, `${slug}-${width}.jpg`))
      await base.clone().webp(webp).toFile(path.join(out, `${slug}-${width}.webp`))
    }

    // Square detail crop taken from the centre of the garment.
    const side = Math.round(Math.min(meta.width, meta.height) * 0.62)
    const detail = sharp(input).extract({
      width: side,
      height: side,
      left: Math.round((meta.width - side) / 2),
      top: Math.round((meta.height - side) / 2),
    })
    await detail.clone().resize(900, 900).jpeg(jpeg).toFile(path.join(out, `${slug}-detail.jpg`))
    await detail.clone().resize(900, 900).webp(webp).toFile(path.join(out, `${slug}-detail.webp`))
  }

  console.log(`Optimised ${sources.length} photographs into public/images`)
}

build().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
