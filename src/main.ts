import './assets/styles/main.css';

import { createPinia } from 'pinia';
import { createApp } from 'vue';
import { Tab, Tabs } from 'vue3-tabs-component';

import App from './App.vue';
import router from './router';

/**
 * Vue 3 App
 */
const pinia = createPinia();
const app = createApp(App);
//app.config.globalProperties.config = config;

/* https://github.com/Jacobs63/vue3-tabs-component#remembering-the-last-opened-tab */
app.component('tabs', Tabs);
app.component('tab', Tab);
/*
app.config.compilerOptions.isCustomElement = (tag) =>
  ['v-sheet', 'v-tabs', 'v-tab', 'v-divider', 'v-tabs-window', 'v-tabs-window-item'].includes(tag)
*/
app.use(pinia);
app.use(router);

app.mount('#app');
