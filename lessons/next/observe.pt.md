# Veja o que o agente fez

> **Objetivo:** Abrir o registro de uma resposta de IA e achar o passo que deu errado.
>
> **No trabalho:** O agente passou o preço errado pra um cliente. O sistema não mostra nenhum erro. No trace, alguém vê que ele leu uma tabela antiga no passo 3.

**Antes:** Agentes: IA que usa ferramentas

Um sistema comum falha com um erro. Uma IA pode falhar com uma resposta linda. Por isso você precisa salvar cada passo. Isso se chama **observabilidade**.

- **Trace:** a história completa de uma resposta: pergunta, ferramentas chamadas, resultados, tokens, tempo e custo.
- **Langfuse** é de código aberto e mostra os traces em uma página. **LangSmith** e **Arize Phoenix** fazem um trabalho parecido.

Quatro números pra acompanhar: quantas respostas certas, quanto tempo levaram, quanto custaram, quantas foram pra uma pessoa.

*Conferido em dezembro de 2026.*

## Faz isso

1. Liga seu agente da lojinha no Langfuse, com o plano gratuito.
2. Faz 10 perguntas, 2 delas impossíveis.
3. Abre o trace mais lento e o mais caro. Explica cada um.

## Cola isso

```
Me ajude a colocar tracing com Langfuse no meu agente em Python. Confira antes
a documentação oficial atual. Um passo por vez, eu escrevo o código.
Nunca mande dados reais de clientes nos traces.
Depois peça para eu achar: o passo mais lento, o passo mais caro
e uma resposta errada que não teve mensagem de erro.
```

## Terminou quando

Você achou uma resposta errada e o passo exato onde ela começou.
