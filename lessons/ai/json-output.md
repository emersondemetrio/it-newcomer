# Answers in a fixed format

> **Goal:** Turn messy text into data that a program can use.
>
> **At work:** Orders arrive by email, each one written in a different way. The model returns customer, product and quantity as JSON, and the system creates the order.

**First:** Call a model from your code

## Do this

1. Paste the message below and get 15 messy emails.
2. Write a script that sends each one to the model and receives JSON.
3. Check every field in Python. If something is missing, save the email in a "review" file.

## Paste this

```
Write 15 made-up order emails for a small shop. Make them messy:
typos, missing quantity, two products in one email, one that is not an order.
Then help me make the Gemini API return JSON with a fixed schema:
customer, items, quantity, notes. I write the code. Remind me to
validate the result, because the model can be wrong.
```

## Done when

The good emails became JSON, and the bad ones are in the review file.
