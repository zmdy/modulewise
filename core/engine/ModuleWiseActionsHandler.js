/* ModuleWiseActionsHandler.js */

export default class ModuleWiseActions {
    // Constructor
    constructor(engine) {
        this.engine = engine;

        // Defines the default actions of the buttons
        this.defaultActions = {
            handleNext: function (buttonActionParams) { buttonActionParams.engine.renderer.renderScreen('next'); },
            handlePrevious: function (buttonActionParams) { buttonActionParams.engine.renderer.renderScreen('previous'); },
            handleReport: function (buttonActionParams) {
                // Renders the report...
                let report = buttonActionParams.engine.renderer.renderReport(
                    buttonActionParams.form,
                    buttonActionParams.module
                );

                buttonActionParams.engine.renderer.renderScreen('next', report.outerHTML);
            },
            handleSaveFormReport: async function(buttonActionParams){
                let formToSave = {};
                formToSave[ new Date().toLocaleString() ] = buttonActionParams.form;

                buttonActionParams.engine.storage.setModuleData(
                    formToSave
                );

                buttonActionParams.engine.renderer.renderScreen('next');
            },
            handleViewHistory: async function(buttonActionParams){
                let formHistory = await buttonActionParams.engine.storage.getModuleData();

                // Renders the history...
                let report = buttonActionParams.engine.renderer.renderStorageData(
                    formHistory
                );

                buttonActionParams.engine.renderer.renderScreen('current', report.outerHTML);
            },
            handleDeleteFormReport: function(buttonActionParams){
                buttonActionParams.engine.storage.clearModuleData();
            }
        };

        // Defines the default validations
        this.defaultValidations = {
            validateInput: function (inputActionParams) {
                let pattern = inputActionParams.pattern;

                // Checks if there is no pattern to analyse
                // by default, returns if the input is empty or no
                if (pattern == '') return inputActionParams.value.trim().length > 0;

                // Module inputs
                let moduleInputs = inputActionParams.engine.getInputByName('123');

                // Get the operand and the variable
                let variable = pattern.match(/\$\{(.*?)\}/g)[0];
                let operand = pattern.split('$')[0];

                inputActionParams.value = inputActionParams.engine.actionsHandler.parseVariable(inputActionParams.value, inputActionParams.input.type)

                // Get the name of the variable
                variable = variable.replace('${', '').replace('}', '');

                // Check if the variable exists in defaultVariables or in the module
                if (inputActionParams.engine.getInputByName(variable))
                    variable = inputActionParams.engine.getInputByName(variable).value;
                else if (inputActionParams.engine.actionsHandler.defaultVariables[variable])
                    variable = inputActionParams.engine.actionsHandler.defaultVariables[variable]();
                else variable = null;

                // Parse the variable to the correct type (based on input.type)
                let original_var = variable;
                variable = inputActionParams.engine.actionsHandler.parseVariable(variable, inputActionParams.input.type)

                // Compare the variable with the value of the input
                variable = {
                    var1: inputActionParams.value,
                    var2: variable,
                    operand: operand,
                    result: inputActionParams.engine.actionsHandler.compare(
                        inputActionParams.value,
                        operand,
                        variable
                    ),
                    original_var: original_var
                }

                // Returns
                return variable;
            }

        };

        // Default variables
        this.defaultVariables = {
            TODAY: function () { return new Date(); }
        }
    }

    // Handle buttons click
    handleButtonAction(button, screen, module) {
        // Update the form data
        this.engine.setFormData();

        let action = button.action;
        let buttonActionParams = { engine: this.engine, button: button, screen: screen, module: module, form: this.engine.getFormData() };

        this.engine.log(`Analisando action ${action} do módulo ${module.id}`);

        // Validates if the action exists in the module
        if (module.actions[action]) module.actions[action](buttonActionParams);

        // Validates if the action exists in defaultActions
        else if (this.defaultActions[action]) this.defaultActions[action](buttonActionParams);

        // Otherwise
        else this.defaultActions.handleNext(buttonActionParams);
    }

    // Handle input validation
    handleInputValidation(event, input, screen, module) {
        // Defines the validation function used
        let validation = input.validation;
        let pattern = input.pattern || '';

        // Calls the validation function
        let inputActionParams = { event: event, input: event.srcElement, validation: validation, pattern: pattern, value: event.srcElement.value, module: module, screen: screen, engine: this.engine };

        this.engine.log(`Analisando validation ${validation} do módulo ${module.id} com valor ${event.srcElement.value}`);

        // Initialize the 
        let validation_check = null;

        // Validates if the validation function exists in the module
        if (module.actions[validation]) validation_check = module.actions[validation](inputActionParams);

        // Validates if the validation function exists in defaultValidations
        else if (this.defaultActions[validation]) validation_check = this.defaultValidations[validation](inputActionParams);

        // Otherwise
        else validation_check = this.defaultValidations.validateInput(inputActionParams);

        // Replace the name of the var by the value
        if(typeof validation_check == 'object' ) input.validationMessage = input.validationMessage ? input.validationMessage.replace(new RegExp(/\$\{[^\}]*\}/g), validation_check.original_var) : "Valor incorreto!"
        else input.validationMessage = input.validationMessage ? input.validationMessage : "Valor incorreto!"

        // Gets the correct value of validation_check, as true/false
        validation_check = typeof validation_check == 'object' ? validation_check.result : validation_check;

        // Changes the state of the buttons
        this.engine.renderer.lockButtons(!validation_check);

        // Changes also the class of the input
        if(!validation_check){
            event.srcElement.classList.add('input-error', 'animate__animated', 'animate__shakeX');
            this.engine.getCurrentTextInfo().innerHTML = input.validationMessage;
            this.engine.getCurrentTextInfo().classList.add('input-error', 'animate__animated', 'animate__zoomIn', 'opacity-100');
        }
        else{
            event.srcElement.classList.remove('input-error', 'animate__animated', 'animate__shakeX');
            // this.engine.getCurrentTextInfo().innerHTML = "";
            this.engine.getCurrentTextInfo().classList.remove('input-error', 'opacity-100');
            this.engine.getCurrentTextInfo().classList.add('animate__animated', 'animate__fadeOutDown', 'opacity-0');
        }
    }

    compare(var1, comp, var2) {
        switch (comp) {
            case "==":
                return var1 == var2;

            case "!=":
                return var1 != var2;

            case ">":
                return var1 > var2;

            case ">=":
                return var1 >= var2;

            case "<":
                return var1 < var2;

            case "<=": return var1 <= var2;

            default:
                return null;
        }
    }

    parseVariable(variable, type) {
        if (type == 'date')
            return new Date(variable);

        return variable;
    }
}