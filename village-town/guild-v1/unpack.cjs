// Run with Node.js. Keep the extracted master out of version control.
const fs = require('node:fs')
const path = require('node:path')
const { gunzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const name = path.join(__dirname, 'Guild-v1.glb')
const expected = 'e6130ae5d240fdff1cd9df3e841d4f4c05e543eb05f72cd440ebe7153c14dc5a'
function master() {
  const bytes = gunzipSync(fs.readFileSync(name + '.gz'))
  if (createHash('sha256').update(bytes).digest('hex') !== expected)
    throw Error('Guild V1 checksum mismatch')
  return bytes
}
if (require.main === module) {
  const bytes = master()
  if (fs.existsSync(name)) {
    if (!fs.readFileSync(name).equals(bytes)) throw Error('Refusing to overwrite a different GLB')
  } else fs.writeFileSync(name, bytes, {flag:'wx'})
  console.log(name, bytes.length, 'bytes verified')
}
module.exports = master
