# Webhooks

> **Goal:** Make one system tell another the moment something happens.
>
> **At work:** A payment is approved. The payment company calls the store's webhook, and the order goes to packing without anyone looking at a screen.

**First:** Your first flow in n8n · APIs: how systems talk

## Do this

1. Create a flow in n8n that starts with a **webhook**: an address that waits for a message.
2. Send an order to it with Postman.
3. Write a Python script that sends 5 orders.
4. Save each one in a spreadsheet.

## Paste this

```
Teach me webhooks with n8n on my computer. First, compare a webhook with
asking an API every minute, using an everyday example.
Then guide me: webhook node, test with Postman, a Python script that sends
5 orders as JSON, a new row for each one.
At the end, show me how to refuse a message that does not have
a secret key.
```

## Done when

The 5 orders are in the spreadsheet, and a message without the key is refused.
