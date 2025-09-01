/* ModuleWiseEngine.js */

// Import the render, actions and background modules
import ModuleWiseRender from './ModuleWiseRender.js';

class ModuleWise_Engine {
    // Defines the constructor
    constructor() {
        this.appContainer = document.getElementById('app');
        this.modules = {};
        this.slides = {
            slidesData: [],
            current: null,
            previous: null,
            next: null
        };

        this.init();
        this.log('Starting application', 'info');
    }

    // Initialize the app
    async init() {
        await this.loadModules();

        // Initilizes the Renderer
        this.renderer = new ModuleWiseRender(this);

        // Renders the home
        this.renderer.renderHome();
    }

    // Load the _module.json file
    async loadModules() {
        try {
            const response = await fetch('./core/modules/_modules.json');
            this.modules = await response.json();
        } catch (error) {
            console.error("Erro ao carregar o índice de módulos:", error);
        }
    }

    // Load individual module file
    async loadModule(file, moduleId) {
        try {
            const response = await fetch(`./core/modules/${moduleId}/${file}`);
            const moduleData = await response.json();
            
        } catch (error) {
            console.error("Erro ao carregar o módulo:", error);
        }
    }

    log(message, type="info"){
        console.log(`${new Date().toLocaleString()}\t${type}\t${message}`)
    }


}

document.addEventListener('DOMContentLoaded', () => {
    const app = new ModuleWise_Engine();
    window.engine = app;
});


