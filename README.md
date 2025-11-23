C&B Website Starter Kit

Um boilerplate de alta performance para a criação de sites institucionais e landing pages modernas, construído com Vite, React e TypeScript, e pronto para se integrar ao ecossistema da C&B Engenharia de Software.

📖 Tabela de Conteúdos
Sobre o Projeto

1 - Principais Características

2 - Stack Tecnológica

3 - Começando

4 - Uso

5 - Versionamento

6 - Licença

7 - Contato

🚀 Sobre o Projeto
O C&B Website Starter Kit é a fundação para a "fábrica de sites" da C&B Engenharia de Software. Ele foi projetado para acelerar o desenvolvimento de frontends de alta qualidade, eliminando a necessidade de configurar um projeto do zero a cada novo cliente.

A arquitetura é focada em performance, escalabilidade e manutenibilidade, utilizando as ferramentas mais modernas do ecossistema JavaScript. O kit já vem pré-configurado com um apiClient robusto e um hook de chat stateful (useChat) que se integra perfeitamente com a cb-neo-api, permitindo a criação de chats com memória persistente e histórico de conversas.

Este não é apenas um template, é um produto de software projetado para ser a base de um negócio escalável.

✨ Principais Características
⚡ Vite: Build tool extremamente rápido para uma experiência de desenvolvimento superior.

⚛️ React 18: Utilizando os recursos mais recentes da biblioteca, incluindo hooks.

🔒 TypeScript: Para um código mais seguro, legível e fácil de manter.

💅 Styled Components: Para estilização de componentes de forma isolada e dinâmica.

🔗 Axios & Interceptors: Cliente HTTP (apiClient) centralizado com interceptors para injeção automática de token JWT e tratamento global de erros (como 401).

🤖 Hook de Chat Stateful: O hook useChat já vem pronto com a lógica para gerenciar conversationId, persistir a sessão no localStorage e carregar o histórico de conversas da API.

✅ Pronto para SEO: Estrutura de index.html com suporte a meta tags essenciais e Open Graph.

🔄 Versionamento Automático: Integrado com semantic-release e GitHub Actions para gerar versões e changelogs automaticamente.

🛠️ Stack Tecnológica
React

Vite

TypeScript

Styled Components

Axios

React-Icons

🏁 Começando
Para obter uma cópia local e começar a rodar o projeto, siga estes passos.

Pré-requisitos
Node.js: Certifique-se de ter uma versão LTS instalada (v18 ou superior).

node -v

npm: Gerenciador de pacotes do Node.js.

npm -v

Instalação
Clone o repositório:

git clone https://github.com/seu-usuario-github/cb-website-starter-kit.git

Navegue até a pasta do projeto:

cd cb-website-starter-kit

Instale as dependências:

npm install

Configure as Variáveis de Ambiente:

Crie uma cópia do arquivo de exemplo .env.example e renomeie para .env.

Preencha a variável VITE_API_URL com o endereço da sua cb-neo-api (ex: http://localhost:3000).

# .env
VITE_API_URL=http://localhost:3000

usage Uso
Após a instalação, você pode iniciar o servidor de desenvolvimento local com o seguinte comando:

npm run dev

Isso iniciará o projeto em http://localhost:5173 (ou outra porta disponível) com Hot-Reload, permitindo que você veja suas alterações em tempo real.

📦 Versionamento
Este projeto utiliza Semantic Release para automatizar o versionamento. O versionamento é acionado por cada push na branch main.

As mensagens de commit devem seguir o padrão Conventional Commits:

Use feat:  para novas funcionalidades (gera uma versão MINOR).

Use fix:  para correções de bugs (gera uma versão PATCH).

Use chore:, docs:, style:, refactor:, perf:, test: para outras mudanças que não geram uma nova versão.

Adicione ! após o tipo (ex: feat!:) ou um rodapé BREAKING CHANGE: para mudanças que quebram a compatibilidade (gera uma versão MAJOR).

📄 Licença
Distribuído sob a Licença MIT. Veja LICENSE.txt para mais informações.

📞 Contato
C&B Engenharia de Software

Website: https://www.cbengsoftware.com.br

Seu Nome: Cesar Breitenbach

Link do Projeto: https://github.com/seu-usuario-github/cb-website-starter-kit