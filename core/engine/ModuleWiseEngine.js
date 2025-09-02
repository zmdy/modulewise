/* ModuleWiseEngine.js */

// Import the render, actions and background modules
import ModuleWiseRender from './ModuleWiseRender.js';

class ModuleWise_Engine {
    // Defines the constructor
    constructor() {
        this.appContainer = document.getElementById('app');
        this.modules = {};
        this.screens = {
            module: null,
            screensData: [],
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
            const response = await fetch('./modules/_modules.json');
            let modules = await response.json();

            // Saves each module in this.modules with their ids (names) as keys
            // module_name: { moduleInfoHere }
            for (let m in modules) { this.modules[modules[m].id] = modules[m]; }

        } catch (error) {
            console.error("Erro ao carregar o índice de módulos:", error);
        }
    }

    // Load individual module file
    async loadModule(module) {
        let moduleId = module.id;
        let file = module.file;

        try {
            const response = await fetch(`./modules/${moduleId}/${file}`);
            let moduleData = await response.json();
            return moduleData.screens;
        } catch (error) {
            console.error("Erro ao carregar o módulo:", error);
            return error;
        }
    }

    // Update the screen indexes
    setScreen(current) {
        this.screens.current = (current) % (this.screens.screensData.length);
        this.screens.next = (current + 1) % (this.screens.screensData.length);
        this.screens.previous = (current - 1) % (this.screens.screensData.length);
    }

    // Update the screen indexes to the next ones
    setNextScreen() {
        let current = this.screens.current + 1;
        this.setScreen(current)
    }

    // Get the necessary screen
    getScreen(index = 'current') {
        // Defines the index as a number
        if (index == 'current' || index == 'next' || index == 'previous') {
            index = this.screens[index];
        } 

        return this.screens.screensData[ index ];
    }

    // Update the current module
    setModule(module) {
        this.screens.module = module;
    }

    // Get the current module
    getModule() {
        return this.modules[this.screens.module];
    }

    // Handle buttons click
    handleButtonAction(action){
        console.log(action);

        // TODO
    }

    // Log method
    log(message, type = "info") {
        console.log(`${new Date().toLocaleString()}\t${type}\t${message}`)
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new ModuleWise_Engine();
    window.engine = app;
});


