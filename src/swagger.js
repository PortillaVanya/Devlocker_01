const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const loadYaml = (fileName) => yaml.load(fs.readFileSync(path.join(__dirname, 'docs', fileName), 'utf8'));

const auth = loadYaml('auth.yaml');
const snippets = loadYaml('snippets.yaml');

const merge = (base, ext) => {
  return {
    paths: { ...(base.paths || {}), ...(ext.paths || {}) },
    components: {
      schemas: { ...(base.components?.schemas || {}), ...(ext.components?.schemas || {}) },
      securitySchemes: { ...(base.components?.securitySchemes || {}), ...(ext.components?.securitySchemes || {}) }
    }
  };
};

const merged = merge(auth, snippets);

module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'DevLocker API',
    version: '1.0.0',
    description: 'API para gestión de snippets y autenticación'
  },
  servers: [{ url: 'http://localhost:3000' }],
  paths: merged.paths,
  components: merged.components
};
