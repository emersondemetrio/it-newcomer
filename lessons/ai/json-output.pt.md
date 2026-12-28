# Respostas em formato fixo

> **Objetivo:** Transformar texto bagunçado em dados que um programa usa.
>
> **No trabalho:** Os pedidos chegam por e-mail, cada um escrito de um jeito. O modelo devolve cliente, produto e quantidade em JSON, e o sistema cria o pedido.

**Antes:** Chame um modelo pelo seu código

## Faz isso

1. Cola a mensagem abaixo e recebe 15 e-mails bagunçados.
2. Escreve um script que manda cada um pro modelo e recebe JSON.
3. Confere cada campo em Python. Se faltar algo, salva o e-mail em um arquivo "revisar".

## Cola isso

```
Escreva 15 e-mails inventados de pedidos para uma loja pequena. Bagunçados:
erros de digitação, sem quantidade, dois produtos no mesmo e-mail, um que não é pedido.
Depois me ajude a fazer a API do Gemini devolver JSON com formato fixo:
cliente, itens, quantidade, observações. Eu escrevo o código. Me lembre de
validar o resultado, porque o modelo pode errar.
```

## Terminou quando

Os e-mails bons viraram JSON, e os ruins estão no arquivo de revisão.
