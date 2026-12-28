# Write the spec before the code

> **Goal:** Describe a change so well that an agent, or a person, gets it right.
>
> **At work:** "Add a coupon" became 3 days of rework. With one page saying what happens to an expired coupon, the same task took a morning.

**First:** Code with AI

AI writes code quickly. The slow part is deciding what the code must do. That is why people talk about **spec-driven development**: first the specification, then the code.

A good spec has 4 parts:
- **Goal:** who needs it and why
- **Rules:** what happens in each case, including the strange ones
- **Out of scope:** what you will leave for later
- **Tests:** how to know it is done

*Checked in December 2026.*

## Do this

1. Choose a change for your project.
2. Write the 4 parts on one page.
3. Give the page to an agent in a new chat, with no other explanation.
4. What it got wrong is what was missing on the page. Fix the page and try again.

## Paste this

```
Be a demanding tester. I will paste a one-page spec.
Ask me about the cases I forgot: empty, repeated, expired, two people at
the same time, no internet, no permission. One question at a time.
Do not write code.
```

## Done when

An agent built the change from the page alone, and the tests passed.
