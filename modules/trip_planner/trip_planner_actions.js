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

        // Cria o texto de origem -> destino
        let origem_destino = `<p style='color: ${buttonActionParams.module.color || '#333'}'>
            <strong>De:   </strong> ${buttonActionParams.form[0].icon} ${buttonActionParams.form[0].value}
            <i class="fa-solid fa-arrow-right"></i>
           <strong>Para: </strong> ${buttonActionParams.form[1].icon} ${buttonActionParams.form[1].value}
        </p>`;
        report.innerHTML += origem_destino;

        // Cria o texto das datas de viagem
        let datas_viagem = `<p>
            ${buttonActionParams.form[2].icon} ${new Date(buttonActionParams.form[2].value).toLocaleDateString()} a ${buttonActionParams.form[3].icon} ${new Date(buttonActionParams.form[3].value).toLocaleDateString()} 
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