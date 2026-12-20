const { manifests, versionOf, versionPattern } = require('./release-plan');
const version = require('../package.json').version;
if (!versionPattern.test(version)) throw Error('Invalid version');
for (const f of manifests) if (versionOf(f, require('../' + f)) !== version) throw Error(f);
