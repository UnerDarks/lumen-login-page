# Lumen — Login Page

Página de autenticação completa desenvolvida com **Angular 21** como projeto de estudo, simulando o fluxo de login de um produto SaaS real.

## Telas

- **Sign In** — login com email e senha
- **Sign Up** — cadastro com nome, email, senha e confirmação
- **Forgot Password** — recuperação de senha com estado de sucesso

## Tecnologias

- [Angular 21](https://angular.dev) com componentes standalone
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Reactive Forms](https://angular.dev/guide/forms/reactive-forms) com validação completa
- [RxJS](https://rxjs.dev) — BehaviorSubject para estado de autenticação
- [pnpm](https://pnpm.io) como gerenciador de pacotes

## Funcionalidades

- Validação de formulário (campos obrigatórios, email, mínimo de caracteres, senhas iguais)
- Toggle de visibilidade da senha
- Loading state nos botões durante requisições
- Banner de erro do servidor (ex: credenciais inválidas, email já cadastrado)
- Carrossel de depoimentos com fade automático a cada 4 segundos
- Layout responsivo dois colunas (painel de marca + formulário)
- Lazy loading nas rotas
- Componentes reutilizáveis — o mesmo `AuthPanel` e `AuthForm` servem para todas as páginas

## Estrutura do projeto

```
src/app/
├── core/
│   └── services/
│       └── auth.service.ts        # login, register, forgotPassword
├── shared/
│   └── components/
│       ├── auth-panel/            # lado esquerdo reutilizável
│       ├── auth-form/             # formulário reutilizável
│       └── forgot-password-form/  # formulário de recuperação
└── pages/
    ├── sign-in/
    ├── sign-up/
    └── forgot-password/
```

## Como rodar

```bash
# Instalar dependências
pnpm install

# Rodar em desenvolvimento
pnpm start
```

Acesse `http://localhost:4200`

**Usuário de teste:**
- Email: `demo@lumen.com`
- Senha: `senha123`
