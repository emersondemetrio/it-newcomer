# Escreva a especificação antes do código

> **Objetivo:** Descrever uma mudança tão bem que um agente, ou uma pessoa, acerta.
>
> **No trabalho:** "Colocar um cupom" virou 3 dias de retrabalho. Com uma página dizendo o que acontece com cupom vencido, a mesma tarefa levou uma manhã.

**Antes:** Programe com IA

A IA escreve código rápido. A parte lenta é decidir o que o código deve fazer. Por isso se fala em **spec-driven development**: primeiro a especificação, depois o código.

Uma boa especificação tem 4 partes:
- **Objetivo:** quem precisa e por quê
- **Regras:** o que acontece em cada caso, até nos estranhos
- **Fora do escopo:** o que fica pra depois
- **Testes:** como saber que terminou

*Conferido em dezembro de 2026.*

## Faz isso

1. Escolhe uma mudança pro seu projeto.
2. Escreve as 4 partes em uma página.
3. Dá a página pra um agente em uma conversa nova, sem outra explicação.
4. O que ele errou é o que faltava na página. Arruma a página e tenta de novo.

## Cola isso

```
Seja uma testadora exigente. Vou colar uma especificação de uma página.
Pergunte sobre os casos que eu esqueci: vazio, repetido, vencido, duas pessoas
ao mesmo tempo, sem internet, sem permissão. Uma pergunta por vez.
Não escreva código.
```

## Terminou quando

Um agente fez a mudança só com a página, e os testes passaram.
