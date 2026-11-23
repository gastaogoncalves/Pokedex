@AGENTS.md

## Só para o Claude Code

- As skills de `.claude/skills/` são carregadas automaticamente. Use
  `verificar-regras` antes de dizer que uma tarefa terminou.
- Se o Linear estiver conectado (MCP), atualize o card `POK-n` da tarefa:
  "In Progress" ao começar, link do PR ao abrir e "Done" só depois do merge.
- Antes de commitar, confira com `git config user.email` que o commit sai em
  nome de quem está trabalhando (veja "Autoria conta nota" no AGENTS.md).
