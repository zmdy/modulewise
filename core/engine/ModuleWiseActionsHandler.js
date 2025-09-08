/* ModuleWiseActionsHandler.js */

export default class ModuleWiseActions {
    // Constructor
    constructor(engine){
        this.engine = engine;

        // Defines the default actions of the buttons
        this.defaultActions = {
            handleNext:     function(buttonActionParams){ buttonActionParams.engine.renderer.renderScreen('next');     },
            handlePrevious: function(buttonActionParams){ buttonActionParams.engine.renderer.renderScreen('previous'); },
            handleReport: function(buttonActionParams){
                // Update the form data
                this.engine.setFormData();
                
                console.log(buttonActionParams.engine.getFormData());
                buttonActionParams.engine.renderer.renderScreen('next', 'Viagem aqui teste');
            }
        };

        // Defines the default validations
        this.defaultValidations = {
            validateInput: function(inputActionParams){
                let pattern = inputActionParams.pattern;

                // Checks if there is no pattern to analyse
                // by default, returns if the input is empty or no
                if(pattern=='') return inputActionParams.value.trim().length > 0;
            }

        }
    }

    // Handle buttons click
    handleButtonAction(button, screen, module){
        let action = button.action;
        let buttonActionParams = {engine: this.engine, button: button, screen: screen, module: module};

        this.engine.log(`Analisando action ${action} do módulo ${module.id}`);

        // Validates if the action exists in the module
        if(module.actions[action])              module.actions[action](buttonActionParams);

        // Validates if the action exists in defaultActions
        else if(this.defaultActions[action])    this.defaultActions[action](buttonActionParams);

        // Otherwise
        else                                    this.defaultActions.handleNext(buttonActionParams);
    }

    // Handle input validation
    handleInputValidation(event, input, screen, module){
        // Defines the validation function used
        let validation = input.validation;
        let pattern = input.pattern || '';
        //this.engine.log(`Analisando validation ${validation} do módulo ${module.id} com valor ${event.srcElement.value}`);

        // Calls the validation function
        let inputActionParams = {event: event, input: event.srcElement, validation: validation, pattern: pattern, value: event.srcElement.value};

        // Initialize the 
        let validation_check = null;

        // Validates if the validation function exists in the module
        if(module.actions[validation])              validation_check = module.actions[validation](inputActionParams);

        // Validates if the validation function exists in defaultValidations
        else if(this.defaultActions[validation])    validation_check = this.defaultValidations[validation](inputActionParams);

        // Otherwise
        else                                    validation_check = this.defaultValidations.validateInput(inputActionParams);

        // Changes the state of the buttons
        this.engine.renderer.lockButtons( !validation_check );
    }
}