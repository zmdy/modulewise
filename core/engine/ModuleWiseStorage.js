/* ModuleWiseStorage.js */

export default class ModuleWiseStorage {
    constructor(engine) {
        this.engine = engine;
    }

    async setModuleData(data = null) {
        // Se nenhum dado for informado para salvar
        if (data == null || typeof data != "object") return -1;

        // Recupera os dados que já estão no module
        let moduleData = await this.getModuleData();
        let moduleDataToSave = { ...moduleData.records, ...data };
        console.log(moduleData)

        // Salva os dados e retorna
        let rtr = chrome.storage.sync.set({ [moduleData.module]: moduleDataToSave }, function () {
            if (chrome.runtime.lastError) {
                console.log("Error setting storage:", chrome.runtime.lastError);
            } else {
                console.log("Setting saved successfully");
            }
        });
    }

    async getModuleData(module = null) {
        // Recupera o module
        module = module == null ? this.engine.getModule().id : module;

        let data = await chrome.storage.sync.get(module);
        let current_records = data[module] || {};

        // Retorna
        return { module: module, records: current_records };
    }

    async clearModuleData(module = null) {
        // Recupera o module
        module = module == null ? this.engine.getModule().id : module;

        // Deleta os dados do módulo
        await chrome.storage.sync.remove(module);
    }
}