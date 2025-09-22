/* ModuleWiseEngine.js */

// Import the render, actions and background modules
import ModuleWiseActions from './ModuleWiseActionsHandler.js';
import ModuleWiseRender from './ModuleWiseRender.js';
import ModuleWiseStorage from './ModuleWiseStorage.js';
import modudleWiseStorage from './ModuleWiseStorage.js';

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
            next: null,
            isLocked: false
        };

        this.formData = {};

        this.init();
        this.log('Starting application', 'info');
    }

    // Initialize the app
    async init() {
        await this.loadModules();

        // Initilizes the Renderer
        this.renderer = new ModuleWiseRender(this);

        // Initializes the Action Handler
        this.actionsHandler = new ModuleWiseActions(this);

        // Initializes the Storage
        this.storage = new ModuleWiseStorage(this);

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

            // Loads the action file and adds its content to the modules
            await this.loadModuleActionFile(module)

            return moduleData.screens;
        } catch (error) {
            console.error("Erro ao carregar o módulo:", error);
            return -1;
        }
    }

    // Load individual module actions file
    async loadModuleActionFile(module) {
        let moduleId = module.id;
        let file = module.action_file;
        file = `../../modules/${moduleId}/${file}`;


        // Defines the standard class name + '_actions'
        const className = `${moduleId}_actions`;

        try {
            // 1. Usa import() para carregar o módulo .js dinamicamente.
            const moduleFile = await import(file);

            // 2. Acessa a classe a partir do módulo importado.
            // moduleFile é um objeto que contém as exportações do arquivo.
            const ModuleClass = moduleFile[className];

            if (ModuleClass) {
                // 3. Instancia a classe e retorna o novo objeto.
                this.modules[this.screens.module].actions = new ModuleClass();

                return this.getModule();
            } else {
                console.error(`Classe '${className}' não encontrada no arquivo '${file}'.`);
                return null;
            }

        } catch (error) {
            console.error("Erro ao carregar ou instanciar o arquivo de ações do módulo:", error);
            return null;
        }
    }

    // Update the screen indexes
    setScreen(index = 'current') {
        var current = null;

        // Case next or previous
        if (index == 'next') current = this.screens.current + 1;
        else if (index == 'previous') current = this.screens.current - 1;

        // Case index is a number
        else if (typeof index == 'number') current = index;

        // Case (index=='current')
        else current = this.screens.current;

        // Set screen
        this.screens.current = (current) % (this.screens.screensData.length);
        this.screens.next = (current + 1) % (this.screens.screensData.length);
        this.screens.previous = (current - 1) % (this.screens.screensData.length);
    }

    // Get the necessary screen
    getScreen(index = 'current') {
        // Defines the index as a number
        if (index == 'current' || index == 'next' || index == 'previous') {
            index = this.screens[index];
        }

        return this.screens.screensData[index];
    }

    // Get the screens property
    getScreens() {
        return this.screens;
    }

    // Update the current module
    setModule(module) {
        this.screens.module = module;
    }

    // Get the current module
    getModule() {
        return this.modules[this.screens.module];
    }

    // Get the current container
    getCurrentContainer() {
        return document.querySelector('.container.visible');
    }

    // Get all containers of the current module
    getCurrentModuleContainers() {
        return document.querySelectorAll(`.module_${this.getModule().id}`)
    }

    // Get all inputs of the current module
    getAllInputs() {
        let inputs = document.querySelectorAll(`.module_${this.getModule().id} input`);

        let rtr = [];

        // For each input
        for (let i in inputs) {
            if (typeof inputs[i] == 'object') {
                // Add to the rtr array
                rtr.push({
                    name: inputs[i].name,
                    value: inputs[i].value,
                    checked: inputs[i].checked,
                    icon: inputs[i].getAttribute('icon'),
                    date: new Date().toISOString()
                });

                // Case the object type is radio/checkbox and not checked
                if (
                    (inputs[i].type == 'radio' || inputs[i].type == 'checkbox') &
                    (!inputs[i].checked)
                ){  rtr.pop(); }

            }
        }

        return rtr;
    }

    // Get specific input by name
    getInputByName(name) {
        let inputs = this.getAllInputs();

        for (let i in inputs) if (inputs[i].name == name) return inputs[i];

        return null;
    }

    // Get the current container
    getCurrentTextInfo() {
        return document.querySelector('.container.visible .ModuleWiseTextInfo');
    }

    // Set/update the formData
    setFormData = function (data = null) {
        this.formData = this.getAllInputs();
    }

    // Get formData
    getFormData = function () {
        return this.formData;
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


