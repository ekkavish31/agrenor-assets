// Run with Node.js. Keep the extracted master out of version control.
const fs = require('node:fs')
const path = require('node:path')
const { gunzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const name = path.join(__dirname, 'Hotel-v5.glb')
const expected = 'f67ee393bf6374b1adf506c52e1edb1a360344c920b81a63c9cc72d393b7c445'
function master() {
  const bytes = gunzipSync(fs.readFileSync(name + '.gz'))
  if (createHash('sha256').update(bytes).digest('hex') !== expected)
    throw Error('Hotel V5 checksum mismatch')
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
