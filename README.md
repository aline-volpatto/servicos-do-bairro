# Bosque da Mata · Lista de produtos e serviços

[![CI](https://github.com/aline-volpatto/servicos-do-bairro/actions/workflows/ci.yml/badge.svg)](https://github.com/aline-volpatto/servicos-do-bairro/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-149eca)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![Testes](https://img.shields.io/badge/testes-215%20passando-2b8a3e)
![Feito com agentes de IA](https://img.shields.io/badge/feito%20com-agentes%20de%20IA-275a36)

Catálogo de produtos e serviços oferecidos por moradores do **Parque Residencial Bosque da Mata** e do **BR Felice**
(Tijucas/SC). O catálogo antes circulava como imagem; agora é um site pesquisável, acessível e com contato direto
por WhatsApp ou telefone.

🔗 **Site:** _adicionar o link do Netlify após o deploy_

| Início | Profissional | Busca (tema escuro) | Telefone fixo (tema escuro) |
|---|---|---|---|
| ![Página inicial](docs/imagens/inicio-claro.png) | ![Página do profissional](docs/imagens/profissional-claro.png) | ![Busca](docs/imagens/busca-escuro.png) | ![Telefone fixo](docs/imagens/profissional-fixo-escuro.png) |

## Funcionalidades
- Busca por nome, categoria ou descrição, sem diferenciar acentos nem maiúsculas, com validação acessível.
- Sem busca, mostra as categorias em ordem alfabética, com a quantidade de profissionais em cada uma.
- Página do profissional com cada telefone escrito por extenso:
  - **celular:** ícone do WhatsApp, que abre a conversa direto, e ícone de ligar;
  - **fixo:** só o ícone de ligar.
- Tema claro/escuro com as cores do logo, que segue o modo do sistema e lembra a escolha do visitante.
- 130 contatos e 79 categorias transcritos do catálogo original, com vários telefones e categorias por contato.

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
- **Segurança por padrão:** CSP sem scripts inline (por isso o tema é aplicado por `theme-init.js`),
  links montados só com dígitos validados e cadastros inválidos descartados.
- **Regras fora dos componentes:** `src/utils/` concentra validação, busca e formatação, com 100% de cobertura de linhas.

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
   - `"whatsapp": false` (opcional): esconde o WhatsApp de um celular que não usa o app.
   - Atenção às vírgulas: todo bloco termina com `},` **exceto o último**, que termina com `}`.
3. Clique em *Commit changes…* e escolha **"Create a new branch… and start a pull request"**.
4. O CI valida o arquivo. Se algum cadastro estiver incompleto, com telefone inválido ou com id repetido, o teste
   `profissionais.json` aponta qual é. Com tudo verde, faça o merge e o Netlify publica em ~1 minuto.

### Opção 2: pedir ao agente
Abra uma issue com a label `agente`, por exemplo: *"Adicionar Joana Silva, Confeiteira, (48) 99123-4567"*.
O agente desenvolvedor cria a branch, edita o JSON, roda os testes e abre o PR. Você só aprova e faz o merge.

---

## Agentes (GitHub + Claude Code)

| Agente | Arquivo | Papel |
|---|---|---|
| desenvolvedor | `.claude/agents/desenvolvedor.md` | Implementa com clean code, valida entradas e escreve testes |
| ux-ui | `.claude/agents/ux-ui.md` | Design limpo, responsivo e acessível |
| seguranca | `.claude/agents/seguranca.md` | Roda testes, `npm audit`, testa a validação de formulário e entradas maliciosas, confere headers |
| revisor | `.claude/agents/revisor.md` | Boas práticas, qualidade e cobertura dos testes; dá o veredito |

**Fluxo:** issue com label `agente` ou comentário `@claude ...` → o desenvolvedor trabalha em modo automático
numa branch e abre o PR (`claude-agentes.yml`) → segurança, UX/UI e revisor comentam o PR (`claude-revisao.yml`)
→ o CI roda (`ci.yml`) → **você aprova e faz o merge**.

### Configuração (uma vez só)
1. **Claude GitHub App:** instale em https://github.com/apps/claude e dê acesso a este repositório.
2. **Token:** no terminal, rode `claude setup-token` e salve o resultado em
   *Settings → Secrets and variables → Actions* como `CLAUDE_CODE_OAUTH_TOKEN`.
   Se preferir usar uma chave da API, salve como `ANTHROPIC_API_KEY` e troque a linha `claude_code_oauth_token`
   por `anthropic_api_key` nos dois workflows.
3. **Proteção da `main`** (é isso que garante que só você faz o merge): *Settings → Branches → Add rule* para `main`:
   - ✅ Require a pull request before merging → Require approvals (1) → Require review from Code Owners
   - ✅ Require status checks to pass → `check` (CI)
   - ✅ Block force pushes · ✅ Do not allow bypassing the above settings
4. Crie a label `agente` em *Issues → Labels*.

---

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
- Textos e nome do bairro: `src/config.js`
- Logo: `public/logo-bosque-da-mata.png` · ícone: `public/favicon.png`
- Cores dos temas: variáveis no topo de `src/styles.css`

## Licença
Código sob licença MIT. Os dados de contato pertencem aos moradores e são publicados com a finalidade do catálogo do bairro.
