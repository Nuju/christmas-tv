/* Update the cache-busting ?v= value of style.css, app.js and fullscreen.js in index.html.
   Usage: npm run bump-cache [-- <value>]   (default: today's date as YYYYMMDD) */
const fs = require('node:fs');
const path = require('node:path');

const file = path.resolve(__dirname, '..', 'index.html');
const today = new Date();
const pad = n => String(n).padStart(2, '0');
const value = process.argv[2] ||
  today.getFullYear() + pad(today.getMonth() + 1) + pad(today.getDate());

if (!/^[A-Za-z0-9._-]+$/.test(value)) {
  console.error('Use letters, digits, ".", "_" or "-" only: ' + value);
  process.exit(1);
}

const assets = ['style.css', 'app.js', 'fullscreen.js'];
let html = fs.readFileSync(file, 'utf8');
for (const name of assets) {
  const pattern = new RegExp('(\\./' + name.replace('.', '\\.') + ')(\\?v=[^"]*)?"', 'g');
  const matches = html.match(pattern);
  if (!matches || matches.length !== 1) {
    console.error('Expected exactly one reference to ./' + name + ' in index.html');
    process.exit(1);
  }
  html = html.replace(pattern, '$1?v=' + value + '"');
}
fs.writeFileSync(file, html);
console.log('index.html: ' + assets.join(', ') + ' -> ?v=' + value);
