# Frontend - Ordens de Serviço

Este projeto é a interface web para gerenciamento de Ordens de Serviço. Ele consome a API desenvolvida no backend e permite criar, visualizar, filtrar e atualizar ordens.

O foco principal foi organização de código, separação de responsabilidades e funcionamento das funcionalidades.

---

## Tecnologias utilizadas

* Next.js (App Router)
* TypeScript
* Context API (estado global)
* Tailwind CSS
* Fetch API

---

## Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/rraphaelrr/ordemServico
```

### 2. Acessar a pasta

```bash
cd nome-do-projeto
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Rodar o projeto

```bash
npm run dev
```

A aplicação ficará disponível em:

[http://localhost:3000](http://localhost:3000)

---

## Dependência do backend

Este projeto depende da API rodando localmente.

Certifique-se de que o backend está ativo em:

[http://localhost:3000](http://localhost:3000)

---

## Fluxo da aplicação

* Ao acessar a aplicação, um modal de login é exibido
* O usuário informa um nome
* O frontend chama o endpoint /auth/login
* O token retornado é armazenado
* As próximas requisições utilizam Authorization Bearer Token

---

## Funcionalidades

### Listagem de ordens

Exibe:

* ID
* Cliente
* Descrição
* Status
* Data de criação
* Valor estimado

### Criar ordem

Permite cadastrar uma nova ordem com:

* Cliente
* Descrição
* Valor estimado
* Status inicial

A ordem aparece automaticamente na listagem após criação.

### Filtros

* Por cliente
* Por status

### Ordenação

* Por valor
* Por data de criação

### Busca por ID

Permite buscar uma ordem específica pelo ID.

### Atualização de status

Cada ordem pode ter seu status atualizado diretamente pela interface.

---

## Estrutura do projeto

```
src/
  app/
    page.tsx
    layout.tsx

  components/
    OrdemCard.tsx
    OrdemForm.tsx
    Filtros.tsx
    LoginModal.tsx

  context/
    OrdensContext.tsx

  hooks/
    useOrdens.ts

  services/
    api.ts

  types/
    ordem.ts
```

---

## Testes manuais

Para validar o funcionamento:

1. Abrir a aplicação
2. Fazer login
3. Criar uma nova ordem
4. Verificar se aparece na lista
5. Filtrar por cliente
6. Filtrar por status
7. Buscar por ID
8. Alterar o status de uma ordem
9. Recarregar a página

---

## Decisões técnicas

* Context API foi utilizada por ser suficiente para o escopo
* Fetch foi utilizado para manter simplicidade
* Separação por camadas facilita manutenção
* Regras de negócio mais complexas ficam no backend

