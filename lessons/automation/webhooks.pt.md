# Webhooks

> **Objetivo:** Fazer um sistema avisar o outro na hora em que algo acontece.
>
> **No trabalho:** Um pagamento é aprovado. A empresa de pagamento chama o webhook da loja, e o pedido vai pra embalagem sem ninguém olhar uma tela.

**Antes:** Seu primeiro fluxo no n8n · APIs: como os sistemas conversam

## Faz isso

1. Cria um fluxo no n8n que começa com um **webhook**: um endereço que espera uma mensagem.
2. Manda um pedido pra ele com o Postman.
3. Escreve um script em Python que manda 5 pedidos.
4. Salva cada um em uma planilha.

## Cola isso

```
Me ensine webhooks com o n8n no meu computador. Primeiro, compare um webhook
com perguntar para uma API a cada minuto, usando um exemplo do dia a dia.
Depois me guie: nó de webhook, teste com o Postman, um script em Python que
manda 5 pedidos em JSON, uma linha nova para cada um.
No fim, mostre como recusar uma mensagem que não tem
uma chave secreta.
```

## Terminou quando

Os 5 pedidos estão na planilha, e uma mensagem sem a chave é recusada.
