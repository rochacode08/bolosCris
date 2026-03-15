# 🎂 Bolos da Cris

![Bolos Cris Screenshot](assets/images/doc.png)

> Site institucional e de pedidos de bolos artesanais, com fluxo completo de autenticação, página de receitas e área do usuário — desenvolvido com HTML, CSS e JavaScript puros.

---

## 🌐 Demonstração

Acesse o projeto publicado pelo GitHub Pages:
**[bolosdacris.github.io](https://rochacode08.github.io/bolosCris/)** 

---

## 📌 Visão Geral

**Bolos da Cris** é um site estático que simula um sistema completo de presença digital para uma confeitaria artesanal. O projeto contempla:

- Página inicial com seções de produtos, sobre e contato
- Banner animado com gradiente dinâmico
- Galeria de produtos com efeitos de hover
- Página "Aprenda com a Cris" com receitas e vídeo
- Cadastro e login de usuário com validação no front-end
- Recuperação de senha simulada com contador de reenvio
- Área do usuário com foto de perfil personalizável
- Menu hamburger responsivo para dispositivos móveis
- Chatbot integrado via GPTMaker

---

## 🧱 Estrutura do Projeto

```
bolosCris/
├── index.html                  # Página principal
├── README.md
│
├── assets/
│   ├── docs/                   # Cardápio em PDF
│   ├── hero/                   # Imagens da seção hero
│   ├── icons/                  # Ícones SVG e logos
│   ├── images/                 # Fotos de produtos e perfil
│   └── videos/                 # Vídeo da seção de receitas
│
├── html/
│   ├── aprenda-com-a-cris.html # Página de receitas e vídeo
│   ├── cadastro.html           # Formulário de cadastro
│   ├── esqueci-senha.html      # Recuperação de senha
│   ├── login.html              # Formulário de login
│   └── bem-vindo.html            # Área do usuário (pós-login)
│
├── js/
│   ├── cadastro.js             # Validação e lógica do cadastro
│   ├── esqueci-senha.js        # Lógica de recuperação de senha
│   ├── index.js                # Scripts gerais da home
│   ├── login.js                # Autenticação simulada
│   └── menu.js                 # Menu mobile (hamburger)
│
└── styles/
    ├── index.css               # Arquivo raiz (importa todos os módulos)
    ├── index/
    │   ├── global.css          # Reset, variáveis e tipografia base
    │   ├── nav.css             # Navegação e menu mobile
    │   ├── hero.css            # Seção hero com animações
    │   ├── banner.css          # Banner animado com gradiente
    │   ├── gallery.css         # Galeria de produtos
    │   ├── about.css           # Seção "Sobre a Cris"
    │   ├── footer.css          # Rodapé
    │   ├── aprenda-com-a-cris.css
    │   └── responsive.css      # Media queries globais
    └── user/
        ├── cadastro.css
        ├── login.css
        ├── esqueci-senha.css
        ├── welcome.css
        └── logout.css
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica de todas as páginas |
| **CSS3** | Flexbox, Grid, animações, gradientes e responsividade |
| **JavaScript ES6+** | Validação de formulários, autenticação simulada, interatividade |
| **Google Fonts** | Famílias Syne, Montserrat e Inter |
| **LocalStorage API** | Persistência de usuários e sessão no navegador |
| **GPTMaker** | Chatbot integrado para atendimento |

> Nenhum framework ou biblioteca externa — 100% Vanilla JS e CSS puro.

---

## 🚀 Como Executar Localmente

Por ser um site completamente estático, **não é necessário nenhum servidor ou ferramenta especial**.

### Opção 1 — Abrir direto no navegador

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/bolosCris.git
```
2. Abra o arquivo `index.html` no seu navegador.

### Opção 2 — Live Server (recomendado para desenvolvimento)

Se estiver usando o **VS Code**, instale a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer), clique com o botão direito em `index.html` e selecione **"Open with Live Server"**.

### Opção 3 — Qualquer servidor HTTP simples

```bash
# Python 3
python -m http.server 8080

# Node.js (com npx)
npx serve .
```

Acesse em seguida: `http://localhost:8080`

---

## 🧩 Como o Site Funciona

### ✅ Fluxo de páginas

```
index.html
  ├── html/cadastro.html      → cria conta → redireciona para login
  ├── html/login.html         → autentica  → redireciona para welcome
  │     └── html/esqueci-senha.html (fluxo de recuperação simulado)
  └── html/bem-vindo.html       → área do usuário (protegida)
        └── html/aprenda-com-a-cris.html (receitas)
```

### 🔐 Autenticação Simulada (LocalStorage)

Não há back-end. Toda a lógica de autenticação usa o `localStorage` do navegador:

| Chave | Conteúdo |
|---|---|
| `bolosCris_users` | Objeto com todos os usuários cadastrados (chave = e-mail) |
| `bolosCris_user` | Dados do usuário atualmente logado |
| `bolosCris_logged_in` | Flag `"true"` que controla o estado de sessão |
| `bolosCris_profile_image_<email>` | Foto de perfil em Base64 por usuário |

> ⚠️ Por ser uma simulação front-end, **os dados ficam apenas no navegador local** e não devem ser usados em produção sem um back-end real.

### 🧠 Scripts JavaScript

| Arquivo | Responsabilidade |
|---|---|
| `menu.js` | Abre/fecha menu mobile, bloqueia scroll e fecha ao pressionar ESC |
| `cadastro.js` | Formata telefone, valida campos, impede e-mails duplicados e salva usuário |
| `login.js` | Valida credenciais, migra dados legados e gerencia sessão |
| `esqueci-senha.js` | Verifica e-mail, exibe tela de sucesso e controla contador de reenvio (60s) |
| `index.js` | Validação de formulários e utilitários gerais da home |

---

## 🎨 Arquitetura de Estilos

O CSS é modular e organizado em duas camadas:

- **`styles/index/`** — estilos da página principal, divididos por seção (nav, hero, banner, etc.) e importados em cascata por `styles/index.css`
- **`styles/user/`** — estilos independentes para cada página do fluxo de autenticação

As variáveis de design (cores, fontes) são definidas via **CSS Custom Properties** no `global.css` e reaproveitadas em todos os módulos.

---

## 📱 Responsividade

O layout é responsivo e cobre os seguintes breakpoints:

| Breakpoint | Comportamento |
|---|---|
| `> 1024px` | Layout desktop completo |
| `≤ 1024px` | Ajustes de espaçamento e tipografia |
| `≤ 768px` | Menu hamburger, colunas empilhadas |
| `≤ 425px` | Ajustes finos de hero e galeria |
| `≤ 320px` | Suporte a telas muito pequenas |

---

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um **fork** do repositório
2. Crie uma branch para sua feature: `git checkout -b feature/minha-melhoria`
3. Faça o commit das alterações: `git commit -m 'feat: minha melhoria'`
4. Faça o push para a branch: `git push origin feature/minha-melhoria`
5. Abra um **Pull Request**

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se à vontade para usá-lo, estudar e modificar.

---

## 👨‍💻 Autor

Desenvolvido com 💙 por **[Gabriel Rocha Lopes](https://github.com/rochacode08)**

<a href="mailto:gabrielrocha.devstack@gmail.com">
        <img 
            alt="Email" 
            title="Me envie um email" 
            src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white"
        />
    </a>
    <a href="https://www.linkedin.com/in/gabriel-rocha-devstack">
        <img 
            alt="LinkedIn" 
            title="Me adicione no LinkedIn" 
            src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"
        />
    </a>
    <a href="https://www.instagram.com/gabriel_lopess15/">
        <img 
            alt="Instagram" 
            title="Me siga no Instagram" 
            src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white"
        />
    </a>

---

## 🎂 Conheça o trabalho da Cris

<a href="https://www.instagram.com/bolos_da_criiss/">
    <img 
        alt="Instagram da Cris" 
        title="Siga a Cris no Instagram" 
        src="https://img.shields.io/badge/@bolos__da__criiss-E4405F?style=for-the-badge&logo=instagram&logoColor=white"
    />
</a>