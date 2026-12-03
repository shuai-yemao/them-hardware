'use strict';
const descriptor = require('./descriptor.json');
const { skills } = require('./skill-map.json');
module.exports = { descriptor, pluginSkills: skills.map(({ id }) => id) };
