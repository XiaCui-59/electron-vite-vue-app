import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia} from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
const store = createPinia();
store.use(piniaPluginPersistedstate);
const app = createApp(App)
app.use(router).use(store).mount('#app')
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}