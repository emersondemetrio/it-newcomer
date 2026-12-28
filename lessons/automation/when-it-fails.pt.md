# Quando dá errado

> **Objetivo:** Fazer um fluxo que avisa quando quebra.
>
> **No trabalho:** O fluxo que manda as notas fiscais parou na sexta e ninguém percebeu até segunda. Com um alerta, alguém arruma em 10 minutos.

**Antes:** Webhooks

## Faz isso

1. Quebra seu fluxo de propósito: endereço errado, campo vazio, mesmo pedido duas vezes.
2. Cola a mensagem abaixo e trata os 3 casos.
3. Escreve um guia de meia página: o que o fluxo faz, onde olhar, como rodar de novo.

## Cola isso

```
Me ajude a deixar meu fluxo do n8n seguro. Vou descrever como ele é.
Me ensine: tentar de novo depois de uma falha, mandar um alerta por e-mail,
salvar os dados ruins em uma aba separada e ignorar um pedido repetido.
Um por vez. Depois invente 3 falhas para eu testar.
```

## Terminou quando

As 3 falhas mandam alerta, e nenhum pedido se perde ou se repete.
