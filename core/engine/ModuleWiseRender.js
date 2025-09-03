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

    // Renders the home
    renderHome(title='ModuleWise'){
        // In case this container exists, just shows it again
        if(document.querySelector('#ModuleWiseHomeWindow')){
            this.hideAllContainer()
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

            // Validations
            module.color       = module.color  || '#333';
            module.text_color  = module.text_color || '#fff';
            module.color_hover = module.color_hover || '#05e';

            // Creates the button
            let btn = document.createElement('button');
            btn.innerHTML = `<i class="fa-solid ${module.icon} mr-2"></i> ${module.name}`;
            btn.classList.add(
                `bg-[${module.color}]`, `text-[${module.text_color}]`, `hover:bg-[${module.color_hover}]`,
                'font-bold', 'p-1', 'm-1', 'rounded-md', 'cursor-pointer'
            );
            
            // Event listener of the button
            btn.addEventListener('click', ()=>{this.renderModule(module)});

            container.appendChild(btn);
        }

        this.engine.appContainer.appendChild( container );
        this.renderHomeButton();
    }

    // Renders the home button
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

    // Renders single module
    async renderModule(module){
        // Renders the module
        this.engine.log(`Renderizando o módulo ${ module.id}`);

        // Update the current module
        this.engine.setModule(module.id);

        // Opens the file of the module and then
        // update the engine module screens
        this.engine.screens.screensData = await this.engine.loadModule(module);

        if( this.engine.screens.screensData == -1){
            console.error("Erro ao carregar o módulo: " + module.id);
            return -1;
        }

        // Defines the current screen as the first one
        this.engine.setScreen(0);

        // Render the current screen
        this.renderScreen();
    }

    // Renders single screen
    renderScreen(index='current'){
        // Sets the right screen
        this.engine.setScreen(index);

        // Get the JSON data of the current screen
        var screen = this.engine.getScreen('current');
        var module = this.engine.getModule();

        // Renders the home
        this.engine.log(`Renderizando a screen ${index}`);

        // Colors and transitions
        module.color       = module.color  || '#333';
        module.text_color  = module.text_color || '#333';
        module.color_hover = module.color_hover || '#05e';
        module.transition = module.transition || screen.transition || 'slideInRight';

        // Hide all previous elements
        this.hideAllContainer();

        // Render only the current screen
        var container = document.createElement('div');
        container.classList.add('container', 'visible', 'flex-col', 'p-4', 'animate__animated', `animate__${module.transition}`);

        var containerContent = [];

        // Title
        if(screen.title){
            let title = document.createElement('h1');
            title.classList.add( `text-[${module.color}]`, 'text-lg', 'font-bold', 'mb-3', 'leading-none')
            title.innerHTML = screen.title;

            containerContent.push(title);
        }

        // Image
        if(screen.image){
            let image = document.createElement('img');
            image.src = screen.image.src;
            image.classList.add( ...screen.image.class.split(' ').filter(c => c.length > 0) );
            
            // Adds the image to the array
            if(screen.image.imageFirst){
                // Repeats the first element in the second position
                containerContent.push( containerContent[0] );

                // Replace the first element
                containerContent[0] = image;
            }else{ containerContent.push( image); }
        }

        // Text
        if(screen.text){
            let text = document.createElement('p');
            text.innerHTML = screen.text;

            containerContent.push(text);
        }

        // Input
        if(screen.input){

        }

        // Buttons
        if(screen.buttons || screen.button){
            let buttons = screen.buttons || [screen.button];
            
            // Buttons container
            let buttonsContainer = document.createElement('div');
            buttonsContainer.classList.add('ModuleWiseButtonsContainer', 'flex', 'flex-row', 'mt');

            for(let b in buttons){ 
                // Crete the button
                let button = document.createElement('button');
                button.classList.add(
                    `bg-[${module.color}]`, `hover:bg-[${module.color_hover}]`, 'text-white',
                    'font-bold', 'p-1', 'm-1', 'rounded-md', 'cursor-pointer', 
                );

                button.innerHTML = buttons[b].text;

                // Handles the click
                button.addEventListener('click', ()=>{
                    this.engine.actionsHandler.handleButtonAction(
                        buttons[b],
                        screen,
                        module
                    );
                });

                buttonsContainer.appendChild(button);
            }

            containerContent.push(buttonsContainer);
        }

        // For each content, appends in the container
        for(let c in containerContent){ container.appendChild( containerContent[c] ); }

        // Appends the container in the view
        this.engine.appContainer.appendChild( container );
    }

    // Remove the 'visible' class of all containers
    hideAllContainer(){
        document.querySelectorAll('.container').forEach( (container)=>{container.classList.remove('visible')});
    }
}