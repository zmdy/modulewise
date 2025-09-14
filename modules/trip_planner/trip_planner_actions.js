export class trip_planner_actions {
    myTrip(buttonActionParams) {
        console.log("Essa é a minha viagem");
    }

    // Função interna de reescrita
    handleNext(buttonActionParams) {
        buttonActionParams.engine.renderer.renderScreen('next');
    }

    // Função interna
    handleReport(buttonActionParams) {
        console.log("Está no módulo!!!!");
        console.log(buttonActionParams)

        let report = document.createElement('div');

        // Cria o texto do modo de transporte
        let transporte = `<p style='color: ${buttonActionParams.module.color || '#333'}'>Viagem de ${buttonActionParams.form[2].icon} ${buttonActionParams.form[2].value}</p>`;
        report.innerHTML += transporte;

        // Cria o texto de origem -> destino
        let origem_destino = `<p style='color: ${buttonActionParams.module.color || '#333'}'>
            ${buttonActionParams.form[0].icon} ${buttonActionParams.form[0].value}
            <i class="fa-solid fa-arrow-right"></i>
            ${buttonActionParams.form[1].icon} ${buttonActionParams.form[1].value}
        </p>`;
        report.innerHTML += origem_destino;

        // Cria o texto das datas de viagem
        let datas_viagem = `<p>
            ${buttonActionParams.form[3].icon} ${new Date(buttonActionParams.form[3].value).toLocaleDateString()} a ${buttonActionParams.form[4].icon} ${new Date(buttonActionParams.form[4].value).toLocaleDateString()} 
        </p>`;
        report.innerHTML += datas_viagem;

        
        
        // Renderiza a viagem
        buttonActionParams.engine.renderer.renderScreen('next', report.outerHTML);
    }

    // Teste te função interna para validação
    myInputValidation(input) {
        return input.value.trim().length > 0;
    }
}