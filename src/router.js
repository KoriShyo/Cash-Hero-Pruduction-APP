import Vue from 'vue'
import Router from 'vue-router'

const files = require.context('./routers/', true, /\.js$/i)
let importedRoutes = []
files.keys().forEach(key => {
    for (let file in files(key)) {
        importedRoutes.push(files(key)[file])
    }
})

Vue.use(Router)

export default new Router({
    mode: 'history',
    base: process.env.BASE_URL,
    routes: [
      ...importedRoutes,
        /**
         * No need to add routes here,
         * create one in /src/routers/.../[routeFileName].js
         */
    ]
})
