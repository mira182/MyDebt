import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

const ACCENT = '#6366f1'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: { colors: { primary: ACCENT } },
      light: { colors: { primary: ACCENT } }
    }
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi }
  }
})
