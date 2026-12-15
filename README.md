
# Tarefa 26 — Gerenciador de Tarefas

Projeto desenvolvido para a atividade prática do
curso Full Stack da EBAC.

## Tecnologias

- Next.js 15
- React
- TypeScript
- App Router
- Jest
- React Testing Library

## Funcionalidades

- Listagem de tarefas carregadas no servidor.
- Simulação de busca assíncrona de dados.
- Formulário controlado para adicionar tarefas.
- Validação de tarefas vazias.
- Hook personalizado useContadorDeTarefas.
- Contador atualizado após novas inclusões.
- Exibição do status das tarefas.

As novas tarefas são armazenadas temporariamente
no estado da aplicação e não persistem após
atualizar a página.

## Estrutura

- src/app: páginas e layout.
- src/components: componentes reutilizáveis.
- src/data: simulação de dados.
- src/hooks: hook personalizado.
- src/tests: testes unitários.
- src/types: interfaces TypeScript.

## Instalação

Execute:

    npm install

## Executar a aplicação

    npm run dev

Acesse http://localhost:3000

## Executar os testes

    npm test

## Executar testes com cobertura

    npm run test:coverage

## Compilar para produção

    npm run build

## Testes implementados

Os testes verificam:

- Renderização do formulário NovaTarefa.
- Validação e submissão de novas tarefas.
- Limpeza do input após submissão.
- Quantidade retornada pelo hook.
- Atualização do contador.
- Renderização da lista.
- Integração entre formulário e lista.
- Renderização do resultado da página inicial.

## Arquitetura

A página inicial é um Server Component
assíncrono.

A busca das tarefas ocorre no servidor
por meio de uma função que retorna uma Promise.

O componente PainelTarefas é um Client
Component responsável pela interação.

O hook useContadorDeTarefas retorna o
total de tarefas cadastradas.

## Autor

Marcelo Mello Ramos

## Curso

EBAC — Full Stack
