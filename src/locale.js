import Vue from 'vue'
import VueI18n from 'vue-i18n'

const files = require.context('./locale/', false, /\.json$/i)

// Ready translated locale messages
const messages = {}

files.keys().forEach(key => {
  const lang = key.split('/')[1].split('.')[0]
  messages[lang] = files(key)
})

Vue.use(VueI18n)

// Create VueI18n instance with options
export const i18n = new VueI18n({
  locale: !localStorage.hasOwnProperty('locale') || localStorage.getItem('locale') === undefined ? 'en' : localStorage.getItem('locale'), // set locale
  messages // set locale messages
})
