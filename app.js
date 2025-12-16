import router from './routing/router.js'
import { HomePage } from './pages/HomePage.js';

window.addEventListener('DOMContentLoaded', () => {
    console.log("loaded");
    router.init();
})