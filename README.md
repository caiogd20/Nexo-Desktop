# Nexo Desktop

**Um assistente de inteligência artificial para Windows, desenvolvido com foco em integração com o sistema operacional, extensibilidade e autonomia.**

> Status: Em desenvolvimento.

## Sobre o projeto

O Nexo Desktop é um projeto de assistente de inteligência artificial para Windows. A proposta é criar uma aplicação desktop capaz de integrar diferentes modelos de IA e, futuramente, interagir com recursos do sistema operacional por meio de ferramentas controladas.

O projeto busca oferecer uma arquitetura modular, permitindo adicionar novos modelos, ferramentas e funcionalidades sem depender de um único provedor de inteligência artificial.

Atualmente, o projeto está em sua fase inicial, com uma estrutura básica utilizando Electron e TypeScript.

## Objetivos

- Criar uma aplicação desktop nativa em experiência para Windows.
- Integrar diferentes provedores e modelos de inteligência artificial.
- Permitir a utilização de modelos locais e remotos.
- Desenvolver um sistema extensível de ferramentas (Tools).
- Possibilitar integração controlada com recursos do Windows.
- Manter uma arquitetura modular e de fácil manutenção.

## Tecnologias

| Tecnologia   | Utilização                    |
| ------------ | ----------------------------- |
| Electron 45  | Aplicação desktop             |
| TypeScript 7 | Linguagem principal           |
| Node.js      | Ambiente de execução          |
| HTML         | Interface inicial             |
| npm          | Gerenciamento de dependências |

### Configurações técnicas

- **Módulos:** NodeNext.
- **Versão-alvo do JavaScript:** ES2022.
- **Compilação:** TypeScript (`tsc`).
- **Diretório de código-fonte:** `src/`.
- **Diretório de compilação:** `dist/`.
- **Modo TypeScript:** Strict.
- **Context Isolation:** Habilitado.
- **Node Integration:** Desabilitado.
- **Sandbox:** Habilitado.

## Estrutura do projeto

```text
nexo-desktop/
├── dist/                 # Arquivos JavaScript compilados
│   ├── main.js
│   └── main.js.map
├── node_modules/         # Dependências
├── src/
│   └── main.ts            # Processo principal do Electron
├── .gitignore
├── index.html             # Interface inicial
├── package-lock.json
├── package.json
└── tsconfig.json
```

## Requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/) — versão compatível com as dependências.
- npm — incluído na instalação do Node.js.
- Windows 10 ou superior.

## Como executar

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre no diretório:

```bash
cd nexo-desktop
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Executar o projeto

```bash
npm start
```

O comando executa a compilação do TypeScript e inicia a aplicação Electron.

### Compilação isolada

Caso queira apenas verificar se o código TypeScript compila corretamente:

```bash
npm run build
```

## Scripts disponíveis

| Comando         | Descrição                   |
| --------------- | --------------------------- |
| `npm install`   | Instala as dependências     |
| `npm run build` | Compila o TypeScript        |
| `npm start`     | Compila e inicia o Electron |

## Segurança

A configuração inicial do Electron utiliza algumas medidas de segurança:

- `contextIsolation: true`
- `nodeIntegration: false`
- `sandbox: true`

A intenção é manter uma separação clara entre a interface e o processo principal da aplicação.

Futuramente, as integrações com o sistema operacional deverão utilizar APIs controladas, evitando conceder acesso irrestrito aos recursos do computador.

## Desenvolvimento futuro

As seguintes funcionalidades fazem parte da visão do projeto, mas ainda não estão implementadas:

- Interface utilizando React e TypeScript.
- Integração com modelos locais através do Ollama.
- Integração com provedores de IA remotos.
- Gerenciamento de conversas e histórico.
- Sistema de ferramentas (Tools).
- Sistema de extensões e habilidades (Skills).
- Persistência de dados utilizando SQLite.
- Integração com arquivos, processos e outros recursos do Windows.

## Licença

Licença ainda não definida.
