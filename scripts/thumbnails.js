import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { photos } from '../src/data/photos.js'

const source = 'public/static/img'
const target = 'public/static/thumbs'

await rm(target, { recursive: true, force: true })

await Promise.all(photos.map(async ({ file }) => {
  const output = path.join(target, `${file}.webp`)
  await mkdir(path.dirname(output), { recursive: true })
  try {
    await sharp(path.join(source, file))
      .rotate()
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(output)
  } catch (error) {
    throw new Error(`Miniature impossible pour ${source}/${file} : ${error.message}`)
  }
}))

console.log(`${photos.length} miniatures créées dans ${target}/`)
