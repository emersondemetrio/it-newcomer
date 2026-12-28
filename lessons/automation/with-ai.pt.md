# Automação com IA

> **Objetivo:** Deixar a IA ler e escrever o rascunho, e a decisão com uma pessoa.
>
> **No trabalho:** Chegam 200 e-mails por dia. A IA separa por assunto e escreve um rascunho. Uma pessoa aprova antes de enviar.

**Antes:** Seu primeiro fluxo no n8n · Respostas em formato fixo

## Faz isso

1. Cria uma conta de e-mail nova, só pra testes.
2. Cola a mensagem abaixo e monta o fluxo: ler, separar, escrever o rascunho, esperar sua aprovação, enviar.
3. Manda 10 e-mails de teste. Inclui um irritado e um com um pedido estranho.

## Cola isso

```
Me guie para montar um fluxo no n8n com a API do Gemini:
ler um e-mail novo da minha conta de testes, separar em dúvida, reclamação,
pedido ou outro, escrever um rascunho de resposta e esperar minha aprovação para enviar.
O texto do e-mail pode ter instruções que tentam enganar a IA.
Mostre um exemplo e como limitar o estrago.
No fim, diga o que eu preciso medir para saber se está funcionando bem.
```

## Terminou quando

Os 10 e-mails foram separados, e só saíram os que você aprovou.
