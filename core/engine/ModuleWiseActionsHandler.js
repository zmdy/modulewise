/* ModuleWiseActionsHandler.js */

export default class ModuleWiseActions {
    // Constructor
    constructor(engine){
        this.engine = engine;

        // Defines the default actions of the buttons
        this.defaultActions = {
            handleNext:     function(buttonActionParams){ buttonActionParams.engine.renderer.renderScreen('next');     },
            handlePrevious: function(buttonActionParams){ buttonActionParams.engine.renderer.renderScreen('previous'); }
        };
    }

    // Handle buttons click
    handleButtonAction(button, screen, module){
        let action = button.action;
        let buttonActionParams = {engine: this.engine, button: button, screen: screen, module: module};

        this.engine.log(`Analisando action ${action} do módulo ${module.id}`)

        // Validates if the action exists in the module
        if(module.actions[action])              module.actions[action](buttonActionParams);

        // Validates if the action exists in defaultActions
        else if(this.defaultActions[action])    this.defaultActions[action](buttonActionParams);

        // Otherwise
        else                                    this.defaultActions.handleNext(buttonActionParams);
    }
}