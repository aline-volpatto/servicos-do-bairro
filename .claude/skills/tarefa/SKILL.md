---
name: tarefa
description: Executa uma tarefa completa com os 4 agentes do projeto (desenvolvedor, ux-ui, seguranca, revisor) e deixa uma branch pronta para a Aline revisar no GitHub Desktop. Use quando ela pedir uma funcionalidade, correção ou novo cadastro.
---
Tarefa pedida: $ARGUMENTS

Siga o CLAUDE.md e execute nesta ordem, sem pedir confirmação entre as etapas:

1. **Preparar:** `git status` precisa estar limpo. Se não estiver, pare e avise. Saia da `main` atualizada e crie a branch
   `feat/<descricao-curta>` (ou `fix/...`, `dados/...` para cadastros) com `git switch -c`.
2. **Desenvolvedor:** use o subagente `desenvolvedor` para implementar a tarefa com testes.
   Se a tarefa mexer em interface, use também o subagente `ux-ui` para ajustar o visual.
3. **Segurança:** use o subagente `seguranca` para auditar. Se houver ❌, volte ao desenvolvedor para corrigir.
4. **Revisão:** use o subagente `revisor`. Se o veredito for "Precisa de ajustes", corrija e revise de novo (no máximo 2 voltas).
5. **Fechar:** rode `npm run check`. Com tudo verde, faça commits pequenos no padrão Conventional Commits.
   **Não faça push, merge nem rebase.** Isso é feito pela Aline no GitHub Desktop.
6. **Resumo final** (curto, em português): branch criada, o que mudou, resultado de cada agente e
   o próximo passo: "No GitHub Desktop: Push origin → Create Pull Request → merge no GitHub depois do CI verde".
