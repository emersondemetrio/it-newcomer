# PostgreSQL: o banco das empresas de verdade

> **Objetivo:** Levar seu projeto pro PostgreSQL e deixar rápida uma consulta lenta.
>
> **No trabalho:** A página de pedidos demora 12 segundos. Alguém lê o plano da consulta, cria um índice, e ela abre em menos de um.

**Antes:** Dados e SQL · Construa uma API que outros usam

- **Índice:** como o índice de um livro. Acha sem ler tudo.
- **Transação:** tudo ou nada. O dinheiro sai de uma conta e entra na outra, ou nada acontece.
- **Migration:** um arquivo que muda as tabelas, salvo no Git.
- **Backup:** uma cópia que você já testou.

## Faz isso

1. Roda o PostgreSQL com Docker e leva sua API pra ele.
2. Cria 1 milhão de linhas inventadas.
3. Acha uma consulta lenta com `EXPLAIN ANALYZE`, cria um índice, mede de novo.
4. Faz um backup, apaga uma tabela e recupera.

## Cola isso

```
Me ensine PostgreSQL usando meu projeto da biblioteca. Me ajude a criar
1 milhão de linhas inventadas. Depois me dê 3 consultas lentas, uma por vez.
Eu leio o EXPLAIN ANALYZE e sugiro um índice. Você pergunta por quê.
No fim, teste meu backup comigo, no meu próprio banco de testes.
```

## Terminou quando

Você anotou o tempo antes e depois, e a tabela apagada voltou.
