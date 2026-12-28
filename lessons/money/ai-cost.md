# How much will this AI cost?

> **Goal:** Calculate the monthly cost of an AI feature before building it.
>
> **At work:** The boss asks "how much to answer our emails with AI?". You come back with a number, how you got it and a cheaper option.

**First:** Tokens

The formula:

**requests per month × (input tokens × input price + output tokens × output price)**

An example with made-up prices: 1 dollar per million input tokens and 5 dollars per million output tokens.

- 1,000 emails a day, 30 days: 30,000 emails
- Each one: 800 tokens in, 200 tokens out
- Input: 24 million tokens = 24 dollars
- Output: 6 million tokens = 30 dollars
- **Total: 54 dollars a month**

Four ways to spend less: use a smaller model for easy tasks, send less text, ask for shorter answers, and keep repeated answers saved.

## Do this

1. Make this calculation in a spreadsheet, with cells for each number.
2. Look for the real price of 2 models on the official pages.
3. Calculate for 100, 1,000 and 10,000 emails a day.

## Paste this

```
Be my manager. I will present the monthly cost of an AI feature that
answers emails. Ask hard questions: what if use grows 10 times, what if
the answers get longer, what if the price changes, how do we set a limit.
One question at a time.
```

## Done when

The spreadsheet gives 54 dollars with the example numbers, and you have the total for 2 real models.
