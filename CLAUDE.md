# Serviços do Bairro — regras do projeto

Site estático (React + Vite) para moradores consultarem serviços oferecidos por outros moradores.
Deploy: Netlify (`netlify.toml`). Dados: `src/data/profissionais.json` (nome, categorias[], telefones[], descricao?, whatsapp?, palavrasChave?) e `src/data/palavras-chave.json` (sinônimos ocultos por categoria, usados só na busca).

## Comandos
- `npm ci` · `npm run dev` · `npm test` · `npm run lint` · `npm run build`
- `npm run build` = build do app + build SSR + `scripts/prerender.mjs` (HTML por página, sitemap, robots, 404).
- `npm run check` roda lint + testes + build. **Nada é entregue sem `npm run check` passando.**

## Fluxo de trabalho dos agentes (VS Code + GitHub Desktop)
Os agentes rodam localmente pelo Claude Code no VS Code. Atalho: `/tarefa <pedido>`.
1. **desenvolvedor** cria a branch `feat/...`, `fix/...` ou `dados/...`, implementa e testa.
2. **ux-ui** ajusta a interface quando necessário.
3. **seguranca** e **revisor** auditam; o que for apontado é corrigido antes do commit.
4. Os agentes fazem **commit** e param. **Push, Pull Request e merge são feitos pela Aline** no GitHub Desktop
   e no GitHub. Agentes nunca dão push, nunca fazem merge, rebase ou `--force` (bloqueado em `.claude/settings.json`).

## Regras de código
- Componentes precisam renderizar no servidor (pré-render): nada de `window`/`document`/`localStorage` durante o render,
  só dentro de efeitos ou eventos. Metadados das páginas ficam em `src/utils/seo.js`.
- Clean code: funções pequenas, nomes claros em inglês no código, textos de interface em português.
- Lógica fora dos componentes: regras ficam em `src/utils/` e têm teste unitário.
- Toda entrada de usuário e todo dado do JSON passa por validação (`utils/search.js`, `utils/professionals.js`).
- Proibido: `dangerouslySetInnerHTML`, `eval`, `new Function`, `innerHTML`, estilos/scripts inline
  (a CSP do `netlify.toml` bloqueia), dependências novas sem justificativa no PR.
- Links externos: `target="_blank"` sempre com `rel="noopener noreferrer"`. URLs de WhatsApp e `tel:`
  só são montadas a partir de dígitos validados.
- Acessibilidade: labels em campos, foco visível, contraste AA, alvos de toque ≥ 44px, `lang="pt-BR"`.
- Commits no padrão Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
