const fs = require('node:fs'), path = require('node:path');
for (const f of ['README.md','docs/release.md','CHANGELOG.md']) {
  for (const [,url] of fs.readFileSync(f,'utf8').matchAll(/\]\(([^)]+)\)/g)) {
    if (/^(https?:|#|mailto:)/.test(url)) continue;
    if (!fs.existsSync(path.resolve(path.dirname(f),decodeURIComponent(url.split('#')[0])))) throw Error(f + ' ' + url);
  }
}
