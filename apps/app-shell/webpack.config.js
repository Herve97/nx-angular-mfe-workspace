const { withModuleFederation } = require('@nx/module-federation/angular');

module.exports = withModuleFederation({
  name: 'app-shell',
  remotes: {
    "mfe1": "http://localhost:3000/remoteEntry.js",
  },
});
