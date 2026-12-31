const { execSync } = require('node:child_process')
execSync("cross-env NODE_OPTIONS=--no-deprecation next build", {
  stdio: 'inherit', env: { ...process.env, BLA_RELEASE: '1' }
})
