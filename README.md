# ModuleWise
Um framework modular para criar mini-aplicativos como extensões de navegador, de forma simples e rápida.

![Logo ModuleWise](./assets/media/logo-full.png)

O **ModuleWise Engine** é um framework modular para a criação de mini-aplicativos dinâmicos em formato de extensão de navegador. Ele utiliza arquivos JSON para definir a estrutura, o conteúdo e o comportamento de cada módulo, permitindo a criação de fluxos de usuário passo a passo com facilidade e flexibilidade.

## Ajustes e melhorias

O projeto ainda está em desenvolvimento e as próximas atualizações serão voltadas para as seguintes tarefas:

- [X] Permitir a criação de módulos via JSON
- [X] Permitir que os módulos possuam transições personalizadas entre cada janela
- [X] Permitir que os módulos salvem e excluam dados no *storage* do navegador, a partir do popup
- [ ] Permitir a interação dos módulos com sites do browser, via *context menu*
- [ ] Permitir a criação de módulos por meio de um builder WYSIWYG
- [ ] Melhorar a navegação e incluir feedback visual avançado
- [ ] Refatorar e reestruturar o código 
- [ ] Migrar o Tailwind para um arquivo de saída

## 🚀 Instalando ModuleWise

Para instalar o ModuleWise, siga estas etapas:

1. Baixe ou clone o repositório para o seu computador.
2. Abra o Google Chrome e navegue para chrome://extensions.
3. Habilite o Modo desenvolvedor no canto superior direito.
4. Clique em Carregar sem compactação e selecione a pasta do projeto.
5. A extensão será carregada e um ícone do ModuleWise aparecerá na sua barra de ferramentas.

## 🛠️ Como Construir seus Módulos

O poder do ModuleWise reside na sua capacidade de criar novos mini-aplicativos com facilidade. Para construir o seu, siga estes passos simples:

1.  **Crie a Pasta do Módulo**: Crie uma nova pasta com o ID do seu módulo (ex: `meu_modulo`) dentro do diretório `/modules`.

2.  **Defina a Estrutura (JSON)**: Crie um arquivo `meu_modulo.json` dentro da pasta do módulo. Use este arquivo para definir as telas, textos, inputs e botões do seu mini-aplicativo.
    ```json
    {
      "screens": [
        {
          "title": "Olá, Mundo!",
          "text": "Bem-vindo ao meu primeiro módulo.",
          "buttons": [
            { "text": "Avançar", "action": "handleNext" }
          ]
        }
      ]
    }
    ```

3.  **Adicione a Lógica (JS - Opcional)**: Se seu módulo precisar de validações ou ações personalizadas, crie um arquivo `meu_modulo_actions.js` na mesma pasta.
    ```javascript
    export class meu_modulo_actions {
      myCustomAction(params) {
        console.log("Ação personalizada executada!");
      }
    }
    ```

4.  **Registre o Módulo**: Abra o arquivo `_modules.json` e adicione um novo objeto com as informações do seu módulo, incluindo o caminho para os arquivos JSON e JS.

Pronto! Recarregue a extensão em `chrome://extensions` e seu novo módulo estará disponível.

## 📄 Licença

Este projeto está licenciado sob a Licença GNU GENERAL PUBLIC LICENSE.