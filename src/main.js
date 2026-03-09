import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';
import { makeServer } from './server/mirage';
import './assets/main.css';

// Start MirageJS mock server in development
makeServer();

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
