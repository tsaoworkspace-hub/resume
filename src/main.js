import { createApp } from 'vue'
import './styles/base.css'
import App from './App.vue'

createApp(App).mount('#app')

// The anchor targets exist after Vue mounts the page.
const initialSection = document.getElementById(window.location.hash.slice(1))
initialSection?.scrollIntoView({ behavior: 'instant' })
