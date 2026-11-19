# SipdusWeb

## Nome do projeto
**SipdusWeb** — Plataforma de acompanhamento glicêmico médico-paciente

## Integrantes

| Nome completo | RM |
|---|---|
| Giovana Gomes de Souza | RM: 20240335 |
| Julia da Silva Rodrigues Ferreira | RM: 20240323 |
| Júlia Vieira Locatelli de Sousa | RM: 20240042 |

## Descrição do projeto

O **SipdusWeb** é a plataforma web do projeto Sipdus, um sistema de monitoramento glicêmico não invasivo desenvolvido para pessoas com diabetes. Enquanto o dispositivo portátil (ESP32 + sensor óptico MAX30102 + Machine Learning) realiza a leitura da glicemia sem punção, e o aplicativo mobile oferece o acompanhamento diário ao paciente, o **SipdusWeb** cumpre o papel de **conectar médico e paciente**, permitindo que o profissional de saúde acompanhe remotamente a evolução glicêmica de seus pacientes.

### Problema e Solução

**Problema:** Métodos tradicionais de medição glicêmica exigem punções repetidas ao longo do dia, causando dor, desconforto, risco de infecções e baixa adesão ao tratamento. Além disso, há carência de ferramentas que permitam ao médico acompanhar seus pacientes de forma contínua e centralizada.

**Solução:** O SipdusWeb resolve essa lacuna ao oferecer:
- Cadastro e autenticação de médicos com validação de CRM (aprovação manual pelo administrador);
- Área do profissional com visualização dos pacientes vinculados;
- Acompanhamento glicêmico dos pacientes com histórico de medições;
- Autenticação segura de pacientes (com verificação de e-mail);
- Integração com o Firebase para persistência dos dados clínicos.

## Objetivos

- Centralizar o acompanhamento glicêmico de pacientes na visão do médico;
- Permitir que o profissional visualize o histórico e a evolução dos níveis de glicose;
- Garantir cadastro seguro e validado de médicos (via CRM);
- Oferecer uma interface simples, acessível e responsiva;
- Integrar a plataforma web ao ecossistema Sipdus (dispositivo + app mobile).

## Metodologia

O desenvolvimento foi conduzido com **reuniões semanais de alinhamento** entre os integrantes, nas quais eram definidas as tarefas de cada área (mobile, hardware e design) e revisadas as entregas da semana anterior. O trabalho foi dividido por especialidade, com **versionamento de código no GitHub** e **desenvolvimento incremental**, testando cada funcionalidade antes de avançar para a próxima etapa.

Etapas principais:
1. Levantamento do problema e definição do escopo da plataforma web;
2. Modelagem dos fluxos de autenticação (paciente e médico);
3. Implementação das telas e integração com o Firebase (Auth + Realtime Database);
4. Testes locais e ajustes de usabilidade;
5. Deploy da aplicação na Vercel.

## Tecnologias utilizadas

### Banco de dados
- **Firebase Realtime Database** — banco NoSQL em tempo real, utilizado para armazenar os dados dos médicos (nome, CRM, UF, e-mail, status de aprovação) e os registros glicêmicos dos pacientes.

### Autenticação
- **Firebase Authentication** — autenticação por e-mail e senha, com verificação de e-mail para pacientes e validação de CRM para médicos.

### Front-end
- **React 19** — biblioteca para construção da interface;
- **Vite 8** — bundler e servidor de desenvolvimento;
- **JavaScript (JSX)** — linguagem principal da aplicação;
- **CSS inline** — estilização dos componentes.


## Aplicação online e ambiente de implementação

### Link de acesso
🔗 **https://sipdus-qnzew9olu-giovanas-projects-936114ef.vercel.app**

### Ambiente de implementação

| Item | Descrição |
|---|---|
| **Hospedagem (deploy)** | Vercel |
| **Linguagens** | JavaScript (React + JSX) |
| **Ambiente de execução** | Node.js + Vite (build) / navegador (runtime) |
| **Infraestrutura** | Serverless da Vercel (CDN global) |
| **Serviços externos** | Firebase Authentication e Firebase Realtime Database |

### Integrações necessárias
- **Firebase Auth** — login e cadastro de pacientes e médicos;
- **Firebase Realtime Database** — persistência dos dados clínicos e cadastrais.

## Repositório

🔗 **https://github.com/Gigi2705/SipdusWeb**

## Como executar localmente

```bash
# instalar dependências
npm install

# rodar em desenvolvimento
npm run dev

# build de produção
npm run build
