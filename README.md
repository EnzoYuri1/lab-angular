# Laboratórios de Angular — Lab 1, Lab 2 e Lab 3

Atividades acadêmicas em um único projeto Angular 22 (componentes standalone):

- **Lab 1 – Fundamentos:** lista de tarefas com data binding, diretivas, service e rotas.
- **Lab 2 – Reactive Forms:** formulário de cadastro com validações e grupo aninhado.
- **Lab 3 – DI e Serviços Avançados:** serviço de usuários com estado reativo, escopo singleton vs. provider local.

## Sumário

- [Rotas](#rotas)
- [Como executar](#como-executar)
- [Estrutura](#estrutura)
- [Lab 1 – Lista de Tarefas](#lab-1--lista-de-tarefas)
- [Lab 2 – Reactive Forms](#lab-2--reactive-forms)
- [Lab 3 – DI e Serviços Avançados](#lab-3--di-e-serviços-avançados)
- [Separação de responsabilidades](#separação-de-responsabilidades)
- [Nota técnica (Angular 22)](#nota-técnica-angular-22)

## Rotas

| Caminho  | Componente          | Descrição                                |
| -------- | ------------------- | ---------------------------------------- |
| `/`      | `HomeComponent`     | Lista de tarefas, contador e saudação    |
| `/sobre` | `SobreComponent`    | Página Sobre                             |
| `/form`  | `FormUserComponent` | Cadastro com Reactive Forms              |
| `/usuarios` | `UsersPageComponent` | Usuários com o serviço singleton (global) |
| `/usuarios-isolado` | `UsersPageIsoladaComponent` | Usuários com instância própria do serviço |
| `**`     | —                   | Redireciona para Home                    |

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org) 22.22+ ou 24+ (compatível com Angular 22) e npm.

```bash
npm install
npm start                  # abre em http://localhost:4200
npm run build              # gera o build de produção
npm test -- --watch=false  # executa os testes unitários
```

## Estrutura

```text
src/
├── app/
│   ├── core/
│   │   ├── tarefa.service.ts       # service, HttpClient e contrato Tarefa
│   │   ├── tarefa.service.spec.ts
│   │   ├── users.service.ts        # Lab 3: CRUD de usuários com BehaviorSubject
│   │   └── users.service.spec.ts
│   ├── home/                       # Lab 1: página Home
│   │   ├── home.component.ts       # estado, handlers e carregamento do JSON
│   │   ├── home.component.html     # data binding e diretivas
│   │   ├── home.component.css      # estilos da página e classe .done
│   │   └── home.component.spec.ts
│   ├── sobre/                      # Lab 1: página Sobre
│   │   ├── sobre.component.ts
│   │   ├── sobre.component.html
│   │   └── sobre.component.css
│   ├── form-user/                  # Lab 2: Reactive Forms
│   │   ├── form-user.component.ts  # FormGroup, validadores, getters e onSubmit
│   │   ├── form-user.component.html
│   │   └── form-user.component.css # bordas de validação e mensagens de erro
│   ├── usuarios/                   # Lab 3: DI e serviços
│   │   ├── users-list.component.*          # lista reativa com AsyncPipe
│   │   ├── user-form.component.*           # Reactive Forms que chama add()
│   │   ├── users-page.component.*          # página com o serviço global
│   │   └── users-page-isolada.component.*  # página com providers local
│   ├── app.component.ts            # componente principal
│   ├── app.component.html          # cabeçalho, navegação e router-outlet
│   ├── app.component.css
│   ├── app.component.spec.ts
│   ├── app.config.ts               # provideRouter e provideHttpClient
│   └── app.routes.ts               # rotas Home, Sobre, Form, Usuários e wildcard
├── assets/
│   └── tarefas.json                # fonte dos dados das tarefas
├── index.html
├── main.ts
└── styles.css
```

---

## Lab 1 – Lista de Tarefas

Aplicação web de lista de tarefas com tema claro e detalhes em azul.

### Funcionalidades

- Campo de nome com atualização imediata da mensagem de boas-vindas
- Contador com incremento e zeragem (botão **Zerar** desabilitado em zero)
- Lista de tarefas carregada do arquivo `/assets/tarefas.json`
- Mostrar e ocultar a lista de tarefas
- Marcar e desmarcar tarefas como concluídas (texto riscado)
- Navegação entre **Home**, **Sobre** e **Form** sem recarregar a página
- Redirecionamento de rotas inexistentes para Home

### Conceitos aplicados

| Recurso                                           | Onde                                           | Para quê                                                |
| ------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------- |
| Interpolation                                     | `app.component.html`, `home.component.html`    | exibir título, saudação e contador                      |
| Property binding                                  | `home.component.html`                          | desabilitar o botão Zerar quando o contador é zero      |
| Event binding                                     | `home.component.html`                          | incrementar, zerar, alternar a lista e concluir tarefas |
| Two-way binding                                   | `home.component.html` (`[(ngModel)]`)          | sincronizar o campo de nome com o componente            |
| `*ngIf`                                           | `home.component.html`                          | mostrar ou ocultar a lista de tarefas                   |
| `*ngFor`                                          | `home.component.html`                          | percorrer e numerar as tarefas                          |
| `ngClass`                                         | `home.component.html`                          | aplicar a classe `done` às tarefas concluídas           |
| `RouterLink`, `RouterLinkActive` e `RouterOutlet` | `app.component.html` e `app.routes.ts`         | navegação entre as páginas com rota ativa               |
| Service com `HttpClient` e `Observable`           | `core/tarefa.service.ts` e `home.component.ts` | buscar as tarefas do arquivo JSON                       |
| Injeção de dependência                            | construtor de `HomeComponent`                  | receber o `TarefaService`                               |
| Componentes standalone                            | todos os componentes                           | importar diretamente os recursos usados                 |

### Como verificar o carregamento das tarefas

O `HomeComponent` injeta o `TarefaService` no construtor e chama `listar()` no `ngOnInit`. Ao abrir a página Home, o navegador requisita `/assets/tarefas.json`; o retorno deve ser `200` e a lista deve exibir três tarefas, sendo a primeira concluída.

Para conferir: abra o DevTools do navegador (`F12`), acesse a aba **Network**, recarregue a página e verifique a requisição `tarefas.json`. O teste unitário do `TarefaService` também valida essa chamada.

---

## Lab 2 – Reactive Forms

Formulário de cadastro em `/form` (`FormUserComponent`), construído com Reactive Forms.

### Campos e validações

| Campo             | Validadores                                  | Mensagens de erro                                      |
| ----------------- | -------------------------------------------- | ------------------------------------------------------ |
| `nome`            | `required`, `minLength(3)`                   | "Nome é obrigatório." / "Mínimo de 3 caracteres."      |
| `email`           | `required`, `email`                          | "Email é obrigatório." / "Formato de email inválido."  |
| `endereco.rua`    | `required` (`FormGroup` aninhado)            | "Rua é obrigatória."                                   |
| `endereco.cidade` | `required` (`FormGroup` aninhado)            | "Cidade é obrigatória."                                |

### Comportamento

- As mensagens de erro aparecem somente quando o campo está inválido **e** tocado (`invalid && touched`).
- Os inputs ficam com borda vermelha (inválido) ou verde (válido) depois de tocados.
- O botão **Enviar** só é habilitado quando todo o formulário é válido.
- Ao enviar, exibe um `alert` com o JSON dos valores e reseta o formulário.
- O valor atual do formulário é mostrado ao final da página com o pipe `json`.

### Conceitos aplicados

| Recurso                                  | Onde                         | Para quê                                                    |
| ---------------------------------------- | ---------------------------- | ----------------------------------------------------------- |
| `ReactiveFormsModule`                    | `form-user.component.ts`     | habilitar `[formGroup]`, `formControlName` e `formGroupName` |
| `FormGroup` e `FormControl`              | `form-user.component.ts`     | modelar o formulário e seus campos                          |
| `FormGroup` aninhado                     | `endereco`                   | agrupar rua e cidade                                        |
| `Validators`                             | `form-user.component.ts`     | validar obrigatoriedade, tamanho mínimo e formato de e-mail |
| Getters `f` e `e`                        | `form-user.component.ts`     | acessar os controles do formulário e do endereço no template |
| `(ngSubmit)` e `[disabled]`              | `form-user.component.html`   | enviar o formulário e bloquear o botão quando inválido      |
| `*ngIf` com `invalid && touched`         | `form-user.component.html`   | exibir mensagens de erro no momento certo                   |
| Classes `ng-invalid` / `ng-touched`      | `form-user.component.css`    | estilizar os inputs conforme o estado de validação          |
| `JsonPipe`                               | `form-user.component.html`   | exibir `form.value` em tempo real                           |

---

## Lab 3 – DI e Serviços Avançados

Serviço de usuários com CRUD em memória (`core/users.service.ts`), injetado em vários componentes de `usuarios/`.

### Funcionalidades

- `UsersService` com `list`, `getById`, `add`, `update` e `remove`, sempre de forma imutável.
- Formulário (`UserFormComponent`) com validação de `nome` e `email`; ao salvar, chama `add()` e reseta.
- Lista (`UsersListComponent`) que atualiza sozinha via `users$ | async`, com total e botão **Excluir**.
- Duas páginas: `/usuarios` (serviço singleton) e `/usuarios-isolado` (instância própria do serviço).

### Conceitos aplicados

| Recurso                       | Onde                                      | Para quê                                                      |
| ----------------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| `@Injectable`                 | `core/users.service.ts`                   | declarar o serviço injetável                                  |
| `providedIn: 'root'`          | `core/users.service.ts`                   | uma única instância (singleton) para toda a aplicação         |
| `providers` local             | `users-page-isolada.component.ts`         | nova instância do serviço apenas para a página isolada        |
| `BehaviorSubject`             | `core/users.service.ts`                   | guardar o estado e emitir a lista a cada alteração            |
| `AsyncPipe`                   | `users-list.component.html`               | assinar `users$` e atualizar a tela sem `subscribe` manual    |
| Reactive Forms                | `user-form.component.ts`                  | validar e enviar o novo usuário                               |

### Como verificar o escopo

1. Acesse `/usuarios-isolado` e adicione um usuário: ele aparece só nessa página.
2. Vá para `/usuarios`: o usuário **não** aparece (instância diferente).
3. Adicione outro usuário em `/usuarios`, navegue para outra rota e volte: ele continua na lista (singleton).
4. Em `/usuarios-isolado` o estado é recriado a cada visita, pois a instância vive com o componente.

---

## Separação de responsabilidades

- **Lógica:** `core` concentra o acesso aos dados com `TarefaService`; `home.component.ts` mantém o estado e o carregamento inicial; `form-user.component.ts` define o modelo do formulário, as validações e o envio.
- **Interface:** templates HTML/CSS cuidam apenas da exibição; o `AppComponent` organiza o cabeçalho e a navegação.
- **Rotas:** `app.routes.ts` define as páginas Home, Sobre e Form e o redirecionamento de rotas desconhecidas.

## Nota técnica (Angular 22)

Os componentes são standalone por padrão e o projeto usa detecção de mudanças zoneless. Por isso, após a resposta assíncrona do `HttpClient`, o `HomeComponent` chama `ChangeDetectorRef.markForCheck()` para atualizar a tela. O diretório `src/assets` está configurado no `angular.json` para ser servido em `/assets`.
