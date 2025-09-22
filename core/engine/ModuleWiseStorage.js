/* ModuleWiseStorage.js */

export default class ModuleWiseStorage {
    constructor(engine) {
        this.engine = engine;
    }

    async setModuleData(data=null){
        // Se nenhum dado for informado para salvar
        if(data==null || typeof data != "object") return -1;

        // Recupera os dados que já estão no module
        let moduleData = await this.getModuleData();
        let moduleDataToSave = {...moduleData.records, ...data};
        console.log(moduleData)

        // Salva os dados
        chrome.storage.sync.set({ [moduleData.module]: moduleDataToSave });
    }

    async getModuleData(module=null){
        // Recupera o module
        module = module==null ? this.engine.getModule().id : module;

        let data = await chrome.storage.sync.get(module);
        let current_records = data[module] || {};

        // Retorna
        return {module: module, records: current_records};
    }
}