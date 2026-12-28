# Stripe: cobre alguém pelo seu código

> **Objetivo:** Fazer um pagamento de teste funcionar do começo ao fim, sem dinheiro de verdade.
>
> **No trabalho:** Uma empresa pequena quer vender um curso no site. Alguém de dev liga o Stripe, testa um cartão recusado e um reembolso, e só depois coloca no ar.

**Antes:** APIs: como os sistemas conversam · Webhooks

**Stripe** é uma empresa que recebe pagamentos pra outras empresas por uma API. No Brasil, aceita cartão, Pix e boleto. Outras que fazem o mesmo aqui: Mercado Pago, PagBank, Asaas e Pagar.me.

Como funciona:
- **Checkout:** uma página de pagamento hospedada pelo Stripe. O número do cartão nunca passa pelo seu sistema. Usa sempre essa.
- **Webhook:** o Stripe avisa seu sistema que o pagamento foi aprovado. Entrega o produto só depois dessa mensagem.
- **Modo de teste:** tudo funciona igual, com cartões falsos. O mais conhecido é `4242 4242 4242 4242`, com qualquer data futura e qualquer código.
- **Chaves:** a chave secreta movimenta dinheiro. Guarda fora do código e fora do GitHub.

## Faz isso

1. Cria uma conta no Stripe e fica no modo de teste. Não preenche dados bancários.
2. Cola a mensagem abaixo e cria uma página que vende um produto inventado.
3. Paga com o cartão 4242. Depois testa um cartão recusado e um reembolso.

## Cola isso

```
Me guie para montar um pagamento de teste com Stripe Checkout e Python (Flask).
Confira antes a documentação oficial atual. Só modo de teste.
Passos: criar um produto, abrir o Checkout, receber o webhook no meu computador
com a Stripe CLI, conferir a assinatura do webhook, marcar o pedido como pago.
Depois mostre o que acontece se o mesmo webhook chegar duas vezes.
Eu escrevo o código e você revisa.
```

## Terminou quando

O pedido muda pra "pago" só depois do webhook, e o reembolso aparece no painel do Stripe.
