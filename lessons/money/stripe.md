# Stripe: charge someone from your code

> **Goal:** Make a test payment work from start to finish, with no real money.
>
> **At work:** A small company wants to sell a course on its site. A developer connects Stripe, tests a refused card and a refund, and only then turns it on.

**First:** APIs: how systems talk · Webhooks

**Stripe** is a company that receives payments for other companies through an API. In Brazil, it accepts cards, Pix and boleto. Others that do the same here: Mercado Pago, PagBank, Asaas and Pagar.me.

How it works:
- **Checkout:** a payment page hosted by Stripe. The card number never passes through your system. Always use this.
- **Webhook:** Stripe tells your system that the payment was approved. Deliver the product only after this message.
- **Test mode:** everything works the same, with fake cards. The best known is `4242 4242 4242 4242`, with any future date and any code.
- **Keys:** the secret key can move money. Keep it out of the code and out of GitHub.

## Do this

1. Create a Stripe account and stay in test mode. Do not fill in bank details.
2. Paste the message below and create a page that sells a made-up product.
3. Pay with the 4242 card. Then test a refused card and a refund.

## Paste this

```
Guide me to build a test payment with Stripe Checkout and Python (Flask).
Check the current official docs first. Test mode only.
Steps: create a product, open Checkout, receive the webhook on my computer
with the Stripe CLI, check the webhook signature, mark the order as paid.
Then show me what happens if the same webhook arrives twice.
I write the code, you review it.
```

## Done when

The order changes to "paid" only after the webhook, and the refund appears in the Stripe dashboard.
