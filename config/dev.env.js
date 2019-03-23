var merge = require('webpack-merge')
var prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  VUE_APP_NAME: '"Cash Hero"',
  VUE_APP_LOCALE: '"en"',
  VUE_APP_API: '"http://127.0.0.1:8000"',
  VUE_APP_CLIENT_ID: '"3"',
  VUE_APP_CLIENT_SECRET: '"cOMqFTs6VEgIP0ReAed5s1ZKtR7TK1X0799MTWA3"'
})
