export class trip_planner_actions{
    myTrip(buttonActionParams){
        console.log("Essa é a minha viagem");
    }

    // Função interna de reescrita
    handleNext(buttonActionParams){
        buttonActionParams.engine.renderer.renderScreen('next');
    }
}