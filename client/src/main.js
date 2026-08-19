// client/src/main.js
import { createApp } from 'vue';
import App    from './App.vue';
import router from './router/index.js';
import './styles/chat-shell.css';

createApp(App).use(router).mount('#app');
