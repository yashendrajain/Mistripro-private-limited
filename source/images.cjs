// Read dimensions from WebP headers so the first layout reserves space without a network request.
const fs = require('fs'),
  cache = new Map()
function size(file) {
  if (!cache.has(file)) {
    const b = fs.readFileSync(file)
    const tag = b.toString('ascii', 12, 16)
    let dims
    if (tag === 'VP8X') dims = [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
    if (tag === 'VP8 ') dims = [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]
    if (tag === 'VP8L')
      dims = [(b.readUInt32LE(21) & 16383) + 1, ((b.readUInt32LE(21) >> 14) & 16383) + 1]
    if (!dims) throw Error(file)
    cache.set(file, dims)
  }
  return cache.get(file)
}
module.exports = (html) =>
  html.replace(/<img [^>]*src="(assets\/[\w-]+\.webp)"[^>]*>/g, (tag, file) => {
    if (tag.includes('width=')) return tag
    const [w, h] = size(file)
    const smaller = file.replace('.webp', '-720.webp')
    if (w > 720 && fs.existsSync(smaller) && !tag.includes('class="town"')) {
      tag = tag.replace(
        'src="',
        `srcset="${smaller} 720w, ${file} ${w}w" sizes="(max-width: 700px) 92vw, (max-width: 1100px) 52vw, 640px" src="`,
      )
    }
    return tag.replace('<img ', `<img width="${w}" height="${h}" decoding="async" `)
  })
