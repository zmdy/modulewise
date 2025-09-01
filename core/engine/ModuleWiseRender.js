/* ModuleWiseRender.js */

export default class ModuleWiseRender {
    constructor(engine) {
        this.engine = engine;
        this.moduleTransition = 'slide'; // Default transition
        
        // Map of transitions using Animate.css
        this.transitions = {
            'slide': 'animate__fadeInRight',
            'fade': 'animate__fadeIn',
            'bounce': 'animate__bounceIn',
            'zoom': 'animate__zoomIn',
        };
    }

    renderHome(title='ModuleWise'){
        // In case this container exists, just shows it again
        if(document.querySelector('#ModuleWiseHomeWindow')){
            document.querySelectorAll('.container').forEach( (container)=>{container.classList.remove('visible')});
            document.querySelector('#ModuleWiseHomeWindow').classList.add('visible');
            
            return;
        }
            
        // Renders the home
        this.engine.log("Renderizando a home da aplicação...");

        let container = document.createElement('div');
        container.id = 'ModuleWiseHomeWindow'
        container.classList.add('container', 'visible', 'flex-col', 'p-4', 'animate__animated', 'animate__zoomIn');
        container.innerHTML += `<h1 class='mb-3'>
            <img src='./assets/media/logo-full.png' class='w-24'>
            ${title}

        </h1>`;

        // Shows every module
        for(let m in this.engine.modules){
            let module = this.engine.modules[m];
            console.log(module)

            // Validations
            module.color       = module.color  || '#333';
            module.text_color  = module.text_color || '#fff';
            module.color_hover = module.color_hover || '#05e';

            // Creates the button
            let btn = document.createElement('button');
            btn.innerHTML = `<i class="fa-solid ${module.icon} mr-2"></i> ${module.name}`;
            btn.classList.add(
                `bg-[${module.color}]`, `text-[${module.text_color}]`, `hover:bg-[${module.color_hover}]`,
                'font-bold', 'next_container', 'p-1', 'm-1', 'rounded-md', 'cursor-pointer'
            );

            container.appendChild(btn);
        }

        this.engine.appContainer.appendChild( container );
        this.renderHomeButton();
    }

    renderHomeButton(){
        // Style of the button
        let homeButton = document.createElement('button');
        homeButton.id = 'ModuleWiseHomeButton';
        homeButton.innerHTML = '<i class="fa-solid fa-home"></i>';
        homeButton.classList.add(
            'fixed', 'top-4', 'right-4', 'z-50', 'w-6', 'h-6', 'rounded-full',
            'text-white', 'text-sm', 'p-2', 'flex', 'items-center', 'justify-center',
            'shadow-lg', 'hover:scale-110', 'cursor-pointer', 'animate__animated', 'animate__slideInDown'
        );

        // Defines the action of clicking the button
        homeButton.addEventListener('click', ()=>{this.renderHome();} )

        this.engine.appContainer.appendChild( homeButton );
    }

}