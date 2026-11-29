import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './styles/theme.css';
import socket from './lib/socket';
import vuetify from './lib/vuetify';

const app = createApp(App);

app.use(createPinia());

app.use(vuetify);

app.config.globalProperties.$socket = socket;

app.mount('#app');
