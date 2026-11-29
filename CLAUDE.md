# Serviços do Bairro — regras do projeto

Site estático (React + Vite) para moradores consultarem serviços oferecidos por outros moradores.
Deploy: Netlify (`netlify.toml`). Dados: `src/data/profissionais.json` (nome, categorias[], telefones[], descricao?, whatsapp?).

## Comandos
- `npm ci` · `npm run dev` · `npm test` · `npm run lint` · `npm run build`
- `npm run check` roda lint + testes + build. **Nada é entregue sem `npm run check` passando.**

## Fluxo de trabalho dos agentes
1. **desenvolvedor** implementa em uma branch `feat/...` ou `fix/...` e abre um Pull Request.
2. **ux-ui**, **seguranca** e **revisor** analisam o PR e comentam.
3. A **merge na `main` é feita apenas pela Aline**, depois de aprovar o PR. Agentes nunca fazem merge,
   nunca dão push direto na `main` e nunca usam `--force`.

## Regras de código
- Clean code: funções pequenas, nomes claros em inglês no código, textos de interface em português.
- Lógica fora dos componentes: regras ficam em `src/utils/` e têm teste unitário.
- Toda entrada de usuário e todo dado do JSON passa por validação (`utils/search.js`, `utils/professionals.js`).
- Proibido: `dangerouslySetInnerHTML`, `eval`, `new Function`, `innerHTML`, estilos/scripts inline
  (a CSP do `netlify.toml` bloqueia), dependências novas sem justificativa no PR.
- Links externos: `target="_blank"` sempre com `rel="noopener noreferrer"`. URLs de WhatsApp e `tel:`
  só são montadas a partir de dígitos validados.
- Acessibilidade: labels em campos, foco visível, contraste AA, alvos de toque ≥ 44px, `lang="pt-BR"`.
- Commits no padrão Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).
