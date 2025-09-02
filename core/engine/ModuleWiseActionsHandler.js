/* ModuleWiseActionsHandler.js */

export default class ModuleWiseActions {
    // Constructor
    constructor(engine){
        this.engine = engine;
        this.defaultActions = {
            handleNext: 'handle Next',
            handlePrev: 'handle Prev'
        };

        console.log("Inicializando");
    }

    // Handle buttons click
    handleButtonAction(button, screen, module){
        console.log(button, screen, module);

        // TODO
    }
}