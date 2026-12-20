'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const map = require('../skill-map.json');
const descriptor = require('../descriptor.json');
const plugin = require('../plugin.json');
const pkg = require('../package.json');
const codex = require('../.codex-plugin/plugin.json');
const cursor = require('../.cursor-plugin/plugin.json');
const codexMarket = require('../.agents/plugins/marketplace.json');
const cursorMarket = require('../.cursor-plugin/marketplace.json');
const errors = [];
const id = 'them-hardware';
if (map.plugin !== id || descriptor.id !== id || plugin.id !== id || pkg.name !== id || codex.name !== id || cursor.name !== id) errors.push('plugin identity mismatch');
if (![descriptor, plugin, pkg, codex, cursor].every(item => item.version === pkg.version)) errors.push('version mismatch');
if (codexMarket.plugins.length !== 1 || cursorMarket.plugins.length !== 1 || codexMarket.plugins[0].name !== id || cursorMarket.plugins[0].name !== id) errors.push('marketplace registration mismatch');
if (!Array.isArray(map.skills) || map.skills.length < 1 || new Set(map.skills.map(item => item.id)).size !== map.skills.length) errors.push('expected unique Skills');
for (const skill of map.skills) {
  if (skill.path !== `skills/${skill.id}` || !fs.existsSync(path.join(root, skill.path, 'SKILL.md'))) errors.push(`invalid Skill: ${skill.id}`);
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`THEM Hardware validated: ${map.skills.length} Skills`);
