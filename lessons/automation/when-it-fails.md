# When it fails

> **Goal:** Make a flow that warns you when it breaks.
>
> **At work:** The flow that sends invoices stopped on Friday and nobody noticed until Monday. With an alert, someone fixes it in 10 minutes.

**First:** Webhooks

## Do this

1. Break your flow on purpose: wrong address, empty field, same order twice.
2. Paste the message below and handle the 3 cases.
3. Write a half-page guide: what the flow does, where to look, how to run it again.

## Paste this

```
Help me make my n8n flow safe. I will describe it.
Teach me: try again after a failure, send an alert to my email,
save the bad data in a separate sheet, and ignore a repeated order.
One at a time. Then invent 3 failures for me to test.
```

## Done when

The 3 failures send an alert, and no order is lost or repeated.
