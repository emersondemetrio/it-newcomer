# Agentes: IA que usa ferramentas

> **Objetivo:** Criar uma IA que decide qual função chamar pra te responder.
>
> **No trabalho:** O cliente pergunta "cadê meu pedido?". O agente busca o pedido, lê o status e responde. Se precisar de reembolso, chama uma pessoa.

**Antes:** Dados e SQL · Respostas em formato fixo

## Faz isso

1. Usa o banco da lojinha, da missão de SQL.
2. Cola a mensagem abaixo e dá 3 ferramentas pro agente, todas só de leitura.
3. Mostra na tela cada ferramenta que ele chama. Lê a lista e vê se fez sentido.

## Cola isso

```
Me ajude a construir um agente pequeno em Python com a API do Gemini e
function calling. Ferramentas: buscar_cliente, listar_pedidos, status_do_pedido.
Elas leem meu banco SQLite e não podem mudar nada.
Limite a 5 passos por pergunta e mostre cada chamada de ferramenta.
Explique o ciclo: o modelo pede uma ferramenta, meu código executa,
o resultado volta para o modelo. Eu escrevo o código.
```

## Terminou quando

Ele responde a 5 perguntas sobre pedidos, e você consegue explicar cada chamada.
