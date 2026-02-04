const { withModuleFederation } = require('@nx/module-federation/angular');

module.exports = withModuleFederation({
  name: 'app-shell',
  remotes: {
    "mfe-academics": "http://localhost:4200/remoteEntry.js",
    "mfe-finance": "http://localhost:4201/remoteEntry.js",
    "mfe-student-affairs": "http://localhost:4202/remoteEntry.js",
  },

  shared:{
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

  sharedMappings: ['@university-portal/layout'],
});
