# Bosque da Mata · Lista de produtos e serviços

[![CI](https://github.com/aline-volpatto/servicos-do-bairro/actions/workflows/ci.yml/badge.svg)](https://github.com/aline-volpatto/servicos-do-bairro/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-149eca)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![Testes](https://img.shields.io/badge/testes-256%20passando-2b8a3e)
![Feito com agentes de IA](https://img.shields.io/badge/feito%20com-agentes%20de%20IA-275a36)

Catálogo de produtos e serviços oferecidos por moradores do **Parque Residencial Bosque da Mata** e do **BR Felice**
(Tijucas/SC). O catálogo antes circulava como imagem; agora é um site pesquisável, acessível e com contato direto
por WhatsApp ou telefone.

🔗 **Site:** https://servicosbosquedamata.netlify.app

| Início | Profissional | Busca (tema escuro) | Telefone fixo (tema escuro) |
|---|---|---|---|
| ![Página inicial](docs/imagens/inicio-claro.png) | ![Página do profissional](docs/imagens/profissional-claro.png) | ![Busca](docs/imagens/busca-escuro.png) | ![Telefone fixo](docs/imagens/profissional-fixo-escuro.png) |

## Funcionalidades
- Busca por serviço, produto ou nome, sem diferenciar acentos, maiúsculas ou plural, e com várias palavras ("bolo de aniversário").
- Palavras-chave ocultas (`src/data/palavras-chave.json`): quem busca "pães" encontra a padaria e quem busca "dentista" encontra as clínicas, sem poluir a tela.
- Sem busca, mostra as categorias em ordem alfabética, com a quantidade de profissionais em cada uma.
- Página do profissional com cada telefone escrito por extenso:
  - **celular:** ícone do WhatsApp, que abre a conversa direto, e ícone de ligar;
  - **fixo:** só o ícone de ligar.
- Logo redesenhado em SVG + tipografia (Cinzel e Marcellus, hospedadas no próprio site): nítido em qualquer tela e adaptado ao tema escuro.
- Categorias em lista única, agrupadas por letra, no mesmo padrão no celular e no computador.
- **SEO:** cada página é pré-renderizada no build (HTML pronto com título, descrição, Open Graph e dados estruturados), com `sitemap.xml`, `robots.txt` e 404 real. Lighthouse: SEO 100, acessibilidade 100, boas práticas 100.
- Tema claro/escuro com as cores do logo, que segue o modo do sistema e lembra a escolha do visitante.
- 132 contatos e 80 categorias transcritos do catálogo original, com vários telefones e categorias por contato.

---

## 🤖 Como este projeto foi construído: agentes de IA

O projeto foi desenvolvido por **agentes de IA (Claude Code)**, com papéis separados, e **supervisionado por mim**.
Eu defini os requisitos, revisei e aprovei cada mudança. **Nenhum código entra na `main` sem a minha aprovação.**

```mermaid
flowchart LR
    A[Aline: pedido / requisito] --> D[🧑‍💻 Desenvolvedor<br/>implementa + testes]
    D --> U[🎨 UX/UI<br/>acessibilidade e layout]
    U --> S[🔒 Segurança<br/>validação, audit, headers]
    S --> R[🔎 Revisor<br/>boas práticas e cobertura]
    R -->|ajustes| D
    R --> C[commit na branch]
    C --> H{Aline revisa<br/>no GitHub Desktop}
    H -->|push + PR| CI[CI: lint, testes, build, audit]
    CI --> M[Merge feito pela Aline]
    M --> N[Deploy Netlify]
```

| Agente | Responsabilidade | O que encontrou e corrigiu neste projeto |
|---|---|---|
| **Desenvolvedor** | Código limpo, validação de dados e testes | Modelo com vários telefones/categorias, celular antigo sem o 9 corrigido automaticamente |
| **UX/UI** | Responsividade, acessibilidade (WCAG AA), clareza para todas as idades | Foco com contraste 1.7:1 (mínimo 3:1), borda do campo de busca quase invisível, rótulos acessíveis |
| **Segurança** | Testes de entradas maliciosas, `npm audit`, CSP e headers | Termo da busca vindo pela URL sem aviso de limite; faltavam testes de XSS e caracteres nulos |
| **Revisor** | Boas práticas, qualidade dos testes, veredito | Configuração de CI que permitiria ao agente fazer merge sozinho; duplicação de código |

**Meu papel como desenvolvedora:** definição do escopo e das regras (`CLAUDE.md`), configuração dos agentes
(`.claude/agents/`) e das permissões (`.claude/settings.json`, sem push nem merge para os agentes), revisão dos
relatórios, conferência dos dados do catálogo e aprovação de cada merge.
Cada commit tem o trailer `Co-Authored-By: Claude`, então a autoria da IA fica registrada no histórico.

### Decisões técnicas
- **Site estático, sem backend:** os dados são um JSON versionado. Só quem tem acesso ao repositório consegue
  publicar, e todo cadastro passa pelos testes antes do deploy.
- **Pré-renderização (SSG) sem framework extra:** o `npm run build` gera o app, renderiza cada rota com
  `react-dom/server` (`src/entry-server.jsx` + `scripts/prerender.mjs`) e grava um HTML por página, mais o
  `sitemap.xml` e o `robots.txt`. No navegador, o React apenas hidrata. Novos cadastros entram no sitemap sozinhos.
- **Segurança por padrão:** CSP sem scripts inline (por isso o tema é aplicado por `theme-init.js`),
  links montados só com dígitos validados, dados escapados no HTML gerado e cadastros inválidos descartados.
- **Regras fora dos componentes:** `src/utils/` concentra validação, busca, SEO e formatação, com testes.

**Stack:** React 19 · Vite · React Router · Vitest + Testing Library · ESLint · GitHub Actions · Netlify

```bash
npm ci          # instala
npm run dev     # http://localhost:5173
npm run check   # lint + testes + build (obrigatório antes de qualquer PR)
```

Wireframes: [`docs/wireframes.excalidraw`](docs/wireframes.excalidraw) (abra em excalidraw.com).

---

## Como cadastrar um profissional (só a administradora)

Os cadastros ficam em **`src/data/profissionais.json`**. Só quem tem permissão de escrita no repositório consegue
alterar esse arquivo, e a `main` está protegida. Na prática, só você publica mudanças.

### Opção 1: pelo site do GitHub (sem instalar nada)
1. Abra `src/data/profissionais.json` no GitHub e clique no lápis (✏️ *Edit this file*).
2. Copie um bloco existente e cole antes do `]` final, trocando os dados:
   ```json
   {
     "id": "131",
     "nome": "Nome do Profissional ou Empresa",
     "categorias": ["Eletricista"],
     "telefones": ["(48) 9 9999-0000"],
     "descricao": "Opcional: marca, especialidade..."
   }
   ```
   - `id`: um número que ainda não foi usado (o maior + 1).
   - `categorias`: escreva igual às já existentes para agrupar. Pode ter mais de uma: `["Toldos", "Serralheria"]`.
     Uma categoria nova aparece sozinha na página inicial, já em ordem alfabética.
   - `telefones`: do jeito que vier, com ou sem pontuação. Pode ter até 3: `["(47) 9 9922-6400", "(48) 9 9816-3568"]`.
     **Celular** mostra o ícone do WhatsApp (abre a conversa direto) e o de ligar. **Fixo** mostra só o de ligar.
     Celular antigo sem o 9 (ex.: `(47) 9733-3240`) é corrigido sozinho.
   - `descricao` (opcional): aparece embaixo do nome e entra na busca (ex.: "Natura, Boticário e Eudora").
   - `"palavrasChave"` (opcional, não aparece no site): termos extras para a busca, ex.: `["pão", "café"]`.
   - `"whatsapp": false` (opcional): esconde o WhatsApp de um celular que não usa o app.
   - Atenção às vírgulas: todo bloco termina com `},` **exceto o último**, que termina com `}`.
   - **Palavras-chave por categoria:** em `src/data/palavras-chave.json`, a chave é o nome da categoria e a lista vale
     para todos os profissionais dela, ex.: `"Clínica Dentária": ["dentista", "dente"]`. Nada disso aparece na tela.
3. Clique em *Commit changes…* e escolha **"Create a new branch… and start a pull request"**.
4. O CI valida o arquivo. Se algum cadastro estiver incompleto, com telefone inválido ou com id repetido, o teste
   `profissionais.json` aponta qual é. Com tudo verde, faça o merge e o Netlify publica em ~1 minuto.

### Opção 2: pedir aos agentes no VS Code
No painel do Claude Code: `/tarefa adicionar Joana Silva, Confeiteira, (48) 99123-4567`.
Os agentes criam a branch, editam o JSON, rodam os testes e fazem o commit. Você faz push e PR pelo GitHub Desktop.

---

## Agentes (VS Code + Claude Code)

| Agente | Arquivo | Papel |
|---|---|---|
| desenvolvedor | `.claude/agents/desenvolvedor.md` | Implementa com clean code, valida entradas e escreve testes |
| ux-ui | `.claude/agents/ux-ui.md` | Design limpo, responsivo e acessível |
| seguranca | `.claude/agents/seguranca.md` | Roda testes, `npm audit`, testa a validação de formulário e entradas maliciosas, confere headers |
| revisor | `.claude/agents/revisor.md` | Boas práticas, qualidade e cobertura dos testes; dá o veredito |

**Como usar:** abra a pasta no VS Code → painel do Claude Code → modo **Auto** (clique no indicador de modo, embaixo da
caixa de mensagem) → `/tarefa <o que você quer>`. Os 4 agentes trabalham em sequência e deixam uma branch com commits.

**O que os agentes podem e não podem fazer** (`.claude/settings.json`): podem rodar npm, testes, criar branch e commitar.
Não podem dar `push`, `merge`, `rebase`, `reset --hard`, usar `gh` nem ler `.env`. O caminho até a `main` é sempre seu:

**GitHub Desktop:** *Push origin* → *Create Pull Request* → o CI roda no GitHub → você faz o **merge** → o Netlify publica.

### Proteção da `main` (recomendado)
*Settings → Branches → Add rule* para `main`: ✅ Require a pull request before merging · ✅ Require status checks to
pass (`check`) · ✅ Block force pushes. Assim nem por engano alguém publica sem passar pelos testes.

> Opcional: em `docs/workflows-opcionais/` estão workflows para rodar os mesmos agentes direto no GitHub (issues e PRs).
> Para ativar, mova-os para `.github/workflows/` e cadastre o secret `CLAUDE_CODE_OAUTH_TOKEN`.

## Deploy no Netlify
1. *Add new site → Import an existing project → GitHub* → escolha o repositório.
2. Build e headers já vêm do `netlify.toml` (`npm run build`, pasta `dist`, Node 22). Basta clicar em *Deploy*.
3. Cada merge na `main` publica sozinho, e cada PR ganha um link de preview.

## Segurança
- Busca validada (2 a 50 caracteres, só letras, números, espaço, hífen e apóstrofo) com mensagem acessível.
- Dados do JSON validados ao carregar: registros inválidos ou com id repetido são ignorados, e o CI bloqueia o deploy.
- Links do WhatsApp e `tel:` montados só com dígitos validados. Links externos usam `rel="noopener noreferrer"`.
- CSP restritiva, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` e `Permissions-Policy` (`netlify.toml`).
- Sem `dangerouslySetInnerHTML`, sem scripts inline e sem dependências de terceiros em tempo de execução além de React.

## Personalização
- Endereço do site, cidade e se as páginas dos profissionais aparecem no Google (`indexarProfissionais`): `src/config.js`
- Textos e nome do bairro: `src/config.js`
- Logo: `public/logo-bosque-da-mata.png` · ícone: `public/favicon.png`
- Cores dos temas: variáveis no topo de `src/styles.css`

## Licença
Código sob licença MIT. Os dados de contato pertencem aos moradores e são publicados com a finalidade do catálogo do bairro.
