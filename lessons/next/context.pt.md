# Ensine seu projeto pro agente

> **Objetivo:** Escrever os arquivos que fazem um agente trabalhar do seu jeito.
>
> **No trabalho:** Cada sessão nova do agente repetia os mesmos erros. O time escreveu uma página com as regras, e os erros pararam de se repetir.

**Antes:** Claude Code, Codex, Copilot: IA que programa

O agente começa cada sessão sem saber nada sobre você. Esse trabalho se chama **engenharia de contexto**: dar o que ele precisa, e só isso.

- **AGENTS.md** é um arquivo do projeto com as regras que valem sempre: como rodar, como testar, no que nunca mexer. Muitas ferramentas leem. O Claude Code usa um chamado CLAUDE.md.
- **Skills** são pastas com um arquivo `SKILL.md`: instruções pra um tipo de tarefa, abertas só quando precisa. A mesma skill funciona em várias ferramentas.

Uma skill da internet pode ter instruções ruins. Lê antes de instalar, como você leria um contrato.

*Conferido em dezembro de 2026.*

## Faz isso

1. Escreve um AGENTS.md de até 20 linhas pro seu projeto.
2. Pede a mesma tarefa pra um agente com e sem o arquivo. Compara.
3. Cria uma skill pra algo que você repete, como escrever um README.

## Cola isso

```
Me entreviste para escrever o AGENTS.md do meu projeto. Uma pergunta por vez:
o que ele faz, como rodar, como testar, meu estilo, o que é proibido.
Depois escreva uma versão de até 20 linhas. Corte toda linha que um agente
descobriria lendo o código.
```

## Terminou quando

O agente seguiu uma regra que antes ele quebrava.
